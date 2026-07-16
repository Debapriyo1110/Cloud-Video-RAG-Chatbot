import json
import os

TIMESTAMP_FOLDER = "timestamps"

os.makedirs(
    TIMESTAMP_FOLDER,
    exist_ok=True
)


def save_timestamps(
        video_name,
        segments
):

    path = os.path.join(
        TIMESTAMP_FOLDER,
        f"{video_name}_timestamps.json"
    )

    with open(
        path,
        "w",
        encoding="utf-8"
    ) as f:

        json.dump(
            segments,
            f,
            indent=4
        )

    return path