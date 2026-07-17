import os

SUMMARY_FOLDER = "summary"

os.makedirs(
    SUMMARY_FOLDER,
    exist_ok=True
)


def save_summary(
        video_name,
        summary
):

    path = os.path.join(
        SUMMARY_FOLDER,
        f"{video_name}_summary.txt"
    )

    with open(
        path,
        "w",
        encoding="utf-8"
    ) as f:

        f.write(summary)

    return path