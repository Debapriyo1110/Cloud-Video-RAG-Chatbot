import os

AWS_REGION = os.getenv("AWS_REGION", "eu-north-1")
BUCKET_NAME = os.getenv("BUCKET_NAME", "cloud-video-rag-chatbot-debapriyo")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")