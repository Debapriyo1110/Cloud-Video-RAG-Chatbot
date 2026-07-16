from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import shutil

from s3_utils import upload_to_s3
from rag import retrieve_context, build_prompt
from llm import generate_answer
from audio_extractor import extract_audio
from whisper_utils import transcribe
from transcript_utils import save_transcript
from chunking import chunk_text, save_chunks
from embedding import generate_embeddings
from vector_db import (
    create_collection,
    upload_embeddings
)
from metadata import (
    add_video_metadata,
    get_all_videos
)

# -----------------------------------------
# FastAPI Initialization
# -----------------------------------------

app = FastAPI(
    title="Cloud Video-RAG Chatbot",
    version="1.0"
)

# -----------------------------------------
# CORS
# -----------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------------------
# Create folders
# -----------------------------------------

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

# -----------------------------------------
# Create Qdrant Collection
# -----------------------------------------

create_collection()

# -----------------------------------------
# Health Check
# -----------------------------------------

@app.get("/")
def home():
    return {
        "message": "Cloud Video-RAG Backend Running"
    }

# -----------------------------------------
# Get Uploaded Videos
# -----------------------------------------

@app.get("/videos")
def get_videos():
    try:
        videos = get_all_videos()

        if videos is None:
            return []

        return videos

    except Exception as e:
        print("Videos Error:", e)
        return []

# -----------------------------------------
# Upload Endpoint
# -----------------------------------------

@app.post("/upload")
async def upload_video(
    file: UploadFile = File(...)
):
    try:

        filename = file.filename

        filepath = os.path.join(
            UPLOAD_FOLDER,
            filename
        )

        # Save uploaded video
        with open(filepath, "wb") as buffer:
            shutil.copyfileobj(
                file.file,
                buffer
            )

        print("Video Uploaded")

        # Upload to S3
        s3_url = upload_to_s3(
            filepath,
            filename
        )

        print("Uploaded to S3")

        # Extract audio
        audio_path = extract_audio(
            filepath
        )

        print("Audio Extracted")

        # Whisper transcription
        transcript = transcribe(
            audio_path
        )

        print("Transcription Completed")

        # Save transcript
        video_name = os.path.splitext(
            filename
        )[0]

        transcript_path = save_transcript(
            video_name,
            transcript
        )

        print("Transcript Saved")

        # Chunk transcript
        chunks = chunk_text(
            transcript
        )

        save_chunks(
            video_name,
            chunks
        )

        print("Chunks Created")

        # Generate embeddings
        embeddings = generate_embeddings(
            chunks
        )

        print("Embeddings Generated")

        # Upload to Qdrant
        upload_embeddings(
            chunks,
            embeddings
        )

        print("Uploaded to Qdrant")

        # Save metadata
        add_video_metadata(
            filename=filename,
            transcript_file=transcript_path,
            chunk_count=len(chunks),
            embedding_count=len(embeddings),
            s3_url=s3_url
        )

        print("Metadata Saved")

        return {
            "status": "success",
            "message": "Video processed successfully",
            "filename": filename,
            "chunks": len(chunks)
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

# -----------------------------------------
# Chat Endpoint
# -----------------------------------------

class ChatRequest(BaseModel):
    question: str
    filename: str | None = None


@app.post("/chat")
async def chat(
    request: ChatRequest
):
    try:

        context = retrieve_context(
            request.question
        )

        prompt = build_prompt(
            request.question,
            context
        )

        answer = generate_answer(
            prompt
        )

        return {
            "status": "success",
            "question": request.question,
            "answer": answer
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

# -----------------------------------------
# Lambda (keep commented for now)
# -----------------------------------------

# from mangum import Mangum
# handler = Mangum(app)