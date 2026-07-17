from llm import generate_answer


def generate_notes(transcript):

    prompt = f"""
    Generate detailed study notes from the following transcript.

    {transcript}
    """

    return generate_answer(prompt)