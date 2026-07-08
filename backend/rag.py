from embedding import model
from vector_db import search


def retrieve_context(question, top_k=5):
    """
    Retrieve the most relevant chunks from Qdrant.
    """

    query_embedding = model.encode(
        question,
        convert_to_numpy=True
    )

    results = search(
        query_embedding,
        limit=top_k
    )

    context = []

    for point in results.points:
        context.append(
            point.payload["text"]
        )

    return context


def build_prompt(question, context):
    """
    Build the prompt for Phi-2.
    """

    context_text = "\n\n".join(context)

    prompt = f"""
You are an AI assistant.

Answer ONLY using the provided context.

If the answer is not present in the context, reply:

"I could not find the answer in the uploaded videos."

Context:
{context_text}

Question:
{question}

Answer:
"""

    return prompt