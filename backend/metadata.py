import json
import os
from datetime import datetime
from dynamodb_utils import save_video_metadata

METADATA_FOLDER = "metadata"

os.makedirs(METADATA_FOLDER, exist_ok=True)

METADATA_FILE = os.path.join(
    METADATA_FOLDER,
    "videos.json"
)


def load_metadata():

    if not os.path.exists(METADATA_FILE):
        return []

    with open(
        METADATA_FILE,
        "r",
        encoding="utf-8"
    ) as file:

        try:
            return json.load(file)
        except Exception:
            return []


def save_metadata(data):

    with open(
        METADATA_FILE,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            data,
            file,
            indent=4
        )


def add_video_metadata(
        filename,
        transcript_file,
        notes_file,
        summary_file,
        chunk_count,
        embedding_count,
        s3_url
):

    metadata = load_metadata()

    video_data = {

        "filename": filename,

        "upload_time": str(datetime.now()),

        "transcript": transcript_file,

        "chunks": chunk_count,
        
        "notes": notes_file,
        
        "summary": summary_file,

        "embeddings": embedding_count,

        "s3_url": s3_url
    }

    # Save to DynamoDB
    save_video_metadata(video_data)

    # Save locally as backup
    metadata.append(video_data)

    save_metadata(metadata)


def get_all_videos():

    return load_metadata()