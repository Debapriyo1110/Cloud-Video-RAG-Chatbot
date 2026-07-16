import whisper

model = whisper.load_model("base")


def transcribe(audio_path):

    result = model.transcribe(
        audio_path,
        word_timestamps=True
    )

    return {
        "text": result["text"],
        "segments": result["segments"]
    }