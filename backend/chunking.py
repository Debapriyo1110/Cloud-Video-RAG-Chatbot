import os

CHUNK_FOLDER = "chunks"

os.makedirs(CHUNK_FOLDER, exist_ok=True)


def chunk_text(text, chunk_size=500, overlap=50):
    """
    Split transcript into overlapping chunks.

    Parameters
    ----------
    text : str
        Transcript text

    chunk_size : int
        Number of characters per chunk

    overlap : int
        Number of overlapping characters

    Returns
    -------
    list
        List of text chunks
    """

    chunks = []

    start = 0

    while start < len(text):

        end = start + chunk_size

        chunks.append(text[start:end])

        start += chunk_size - overlap

    return chunks


def save_chunks(filename, chunks):
    """
    Save chunks into a text file.
    """

    chunk_path = os.path.join(
        CHUNK_FOLDER,
        f"{filename}_chunks.txt"
    )

    with open(chunk_path, "w", encoding="utf-8") as file:

        for i, chunk in enumerate(chunks):

            file.write(f"Chunk {i+1}\n")

            file.write(chunk)

            file.write("\n")

            file.write("-"*80)

            file.write("\n")

    return chunk_path