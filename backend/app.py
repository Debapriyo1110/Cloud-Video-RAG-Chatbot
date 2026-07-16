from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import shutil
import json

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

from notes_generator import generate_notes
from summary_generator import generate_summary
from notes_utils import save_notes
from summary_utils import save_summary
from timestamp_utils import save_timestamps


# --------------------------------------------------
# FastAPI Initialization
# --------------------------------------------------

app = FastAPI(
    title="Cloud Video-RAG Chatbot",
    version="1.0"
)

# --------------------------------------------------
# CORS
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --------------------------------------------------
# Create folders
# --------------------------------------------------

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

os.makedirs(
    "notes",
    exist_ok=True
)

os.makedirs(
    "summary",
    exist_ok=True
)

os.makedirs(
    "timestamps",
    exist_ok=True
)

# --------------------------------------------------
# Create Qdrant Collection
# --------------------------------------------------

create_collection()

# --------------------------------------------------
# Health Check
# --------------------------------------------------

@app.get("/")
def home():
    return {
        "message": "Cloud Video-RAG Backend Running"
    }


# --------------------------------------------------
# Get Uploaded Videos
# --------------------------------------------------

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


# --------------------------------------------------
# Upload Endpoint
# --------------------------------------------------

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

        with open(
            filepath,
            "wb"
        ) as buffer:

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

        # Extract Audio
        audio_path = extract_audio(
            filepath
        )

        print("Audio Extracted")

        # Whisper Transcription
        transcription = transcribe(
            audio_path
        )

        transcript = transcription["text"]
        segments = transcription["segments"]

        print("Transcription Completed")

        # Save Transcript
        video_name = os.path.splitext(
            filename
        )[0]

        transcript_path = save_transcript(
            video_name,
            transcript
        )

        print("Transcript Saved")

        # Save Timestamps
        timestamp_file = save_timestamps(
            video_name,
            segments
        )

        print("Timestamps Saved")

        # Generate Notes
        notes = generate_notes(
            transcript
        )

        notes_path = save_notes(
            video_name,
            notes
        )

        print("Notes Generated")

        # Generate Summary
        summary = generate_summary(
            transcript
        )

        summary_path = save_summary(
            video_name,
            summary
        )

        print("Summary Generated")

        # Chunk Transcript
        chunks = chunk_text(
            transcript
        )

        save_chunks(
            video_name,
            chunks
        )

        print("Chunks Created")

        # Generate Embeddings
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

        # Save Metadata
        add_video_metadata(
            filename=filename,
            transcript_file=transcript_path,
            notes_file=notes_path,
            summary_file=summary_path,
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


# --------------------------------------------------
# Chat Endpoint
# --------------------------------------------------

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


# --------------------------------------------------
# Get Notes
# --------------------------------------------------

@app.get("/notes/{video_name}")
def get_notes(
    video_name: str
):

    try:

        path = os.path.join(
            "notes",
            f"{video_name}_notes.txt"
        )

        with open(
            path,
            "r",
            encoding="utf-8"
        ) as f:

            notes = f.read()

        return {
            "status": "success",
            "notes": notes
        }

    except Exception as e:

        raise HTTPException(
            status_code=404,
            detail=str(e)
        )


# --------------------------------------------------
# Get Summary
# --------------------------------------------------

@app.get("/summary/{video_name}")
def get_summary(
    video_name: str
):

    try:

        path = os.path.join(
            "summary",
            f"{video_name}_summary.txt"
        )

        with open(
            path,
            "r",
            encoding="utf-8"
        ) as f:

            summary = f.read()

        return {
            "status": "success",
            "summary": summary
        }

    except Exception as e:

        raise HTTPException(
            status_code=404,
            detail=str(e)
        )


# --------------------------------------------------
# Get Timestamps
# --------------------------------------------------

@app.get("/timestamps/{video_name}")
def get_timestamps(
    video_name: str
):

    try:

        path = os.path.join(
            "timestamps",
            f"{video_name}_timestamps.json"
        )

        with open(
            path,
            "r",
            encoding="utf-8"
        ) as f:

            timestamps = json.load(f)

        return timestamps

    except Exception as e:

        raise HTTPException(
            status_code=404,
            detail=str(e)
        )


# --------------------------------------------------
# Lambda (optional)
# --------------------------------------------------

# from mangum import Mangum
# handler = Mangum(app)