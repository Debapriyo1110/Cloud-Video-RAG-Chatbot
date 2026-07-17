import os

NOTES_FOLDER = "notes"

os.makedirs(
    NOTES_FOLDER,
    exist_ok=True
)


def save_notes(
        video_name,
        notes
):

    path = os.path.join(
        NOTES_FOLDER,
        f"{video_name}_notes.txt"
    )

    with open(
        path,
        "w",
        encoding="utf-8"
    ) as f:

        f.write(notes)

    return path