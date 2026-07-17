from llm import generate_answer


def generate_summary(transcript):

    prompt = f"""
    Generate a concise summary of the following transcript.

    {transcript}
    """

    return generate_answer(prompt)