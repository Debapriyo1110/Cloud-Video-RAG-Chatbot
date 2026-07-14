import boto3
from config import *

s3 = boto3.client(
    "s3",
    region_name=AWS_REGION
)

def upload_to_s3(file_path, file_name):

    s3.upload_file(
        file_path,
        BUCKET_NAME,
        file_name
    )

    url = (
        f"https://{BUCKET_NAME}"
        f".s3.{AWS_REGION}.amazonaws.com/"
        f"{file_name}"
    )

    return url