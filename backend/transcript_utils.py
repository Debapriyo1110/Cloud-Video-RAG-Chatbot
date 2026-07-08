import os

TRANSCRIPT_FOLDER = "transcripts"

os.makedirs(TRANSCRIPT_FOLDER, exist_ok=True)


def save_transcript(filename, transcript):
    """
    Save the transcript as a text file.

    Parameters
    ----------
    filename : str
        Original video/audio filename (without extension)

    transcript : str
        Text returned by Whisper

    Returns
    -------
    str
        Path of the saved transcript
    """

    transcript_path = os.path.join(
        TRANSCRIPT_FOLDER,
        f"{filename}.txt"
    )

    with open(transcript_path, "w", encoding="utf-8") as file:
        file.write(transcript)

    return transcript_path