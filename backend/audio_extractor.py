from moviepy import VideoFileClip
import os


def extract_audio(video_path):

    audio_folder = "audio"

    os.makedirs(audio_folder, exist_ok=True)

    filename = os.path.splitext(os.path.basename(video_path))[0]

    audio_path = os.path.join(audio_folder, filename + ".mp3")

    video = VideoFileClip(video_path)

    video.audio.write_audiofile(audio_path)

    video.close()

    return audio_path