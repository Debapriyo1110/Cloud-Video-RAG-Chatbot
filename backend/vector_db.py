from qdrant_client import QdrantClient
from qdrant_client.models import (
    VectorParams,
    Distance,
    PointStruct
)
import uuid

# ----------------------------
# Qdrant Cloud Configuration
# ----------------------------

QDRANT_URL = "https://b8ed9eb9-0eb3-4bad-889f-a13211a4c456.sa-east-1-0.aws.cloud.qdrant.io"

QDRANT_API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2Nlc3MiOiJtIiwic3ViamVjdCI6ImFwaS1rZXk6MDI1NTNhZGMtMmM1Yy00MGQxLWIyNDktZDMzMzU3NjVjZTMzIn0.TLciod9N-kTM1d7WRoHs8K20hl7xVogcz1zS-fPjdWg"


COLLECTION_NAME = "video_rag_collection"

# ----------------------------
# Connect to Qdrant Cloud
# ----------------------------

client = QdrantClient(
    url=QDRANT_URL,
    api_key=QDRANT_API_KEY
)

# ----------------------------
# Create Collection
# ----------------------------

def create_collection():

    collections = client.get_collections().collections

    existing = [c.name for c in collections]

    if COLLECTION_NAME not in existing:

        client.create_collection(

            collection_name=COLLECTION_NAME,

            vectors_config=VectorParams(

                size=384,

                distance=Distance.COSINE

            )

        )

# ----------------------------
# Upload Embeddings
# ----------------------------

def upload_embeddings(chunks, embeddings):

    points = []

    for chunk, embedding in zip(chunks, embeddings):

        points.append(

            PointStruct(

                id=str(uuid.uuid4()),

                vector=embedding.tolist(),

                payload={

                    "text": chunk

                }

            )

        )

    client.upsert(

        collection_name=COLLECTION_NAME,

        points=points

    )

# ----------------------------
# Search Similar Chunks
# ----------------------------

def search(query_embedding, limit=5):

    results = client.query_points(

        collection_name=COLLECTION_NAME,

        query=query_embedding.tolist(),

        limit=limit

    )

    return results