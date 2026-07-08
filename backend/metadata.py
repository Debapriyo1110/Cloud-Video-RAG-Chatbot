import json
import os
from datetime import datetime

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

        return json.load(file)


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
        chunk_count,
        embedding_count
):

    metadata = load_metadata()

    metadata.append({

        "filename": filename,

        "upload_time": str(datetime.now()),

        "transcript": transcript_file,

        "chunks": chunk_count,

        "embeddings": embedding_count

    })

    save_metadata(metadata)


def get_all_videos():

    return load_metadata()