from sentence_transformers import SentenceTransformer
import numpy as np
import os
import json

# Load embedding model only once
model = SentenceTransformer("all-MiniLM-L6-v2")

EMBEDDING_FOLDER = "embeddings"

os.makedirs(EMBEDDING_FOLDER, exist_ok=True)


def generate_embeddings(chunks):
    """
    Generate embeddings for all text chunks.
    """

    embeddings = model.encode(
        chunks,
        convert_to_numpy=True
    )

    return embeddings


def save_embeddings(filename, chunks, embeddings):
    """
    Save embeddings and corresponding text chunks.
    """

    output = []

    for chunk, embedding in zip(chunks, embeddings):

        output.append({

            "chunk": chunk,

            "embedding": embedding.tolist()

        })

    save_path = os.path.join(

        EMBEDDING_FOLDER,

        f"{filename}.json"

    )

    with open(

        save_path,

        "w",

        encoding="utf-8"

    ) as file:

        json.dump(

            output,

            file,

            indent=4

        )

    return save_path