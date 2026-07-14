import boto3
from config import *

dynamodb = boto3.resource(
    "dynamodb",
    region_name=AWS_REGION
)

table = dynamodb.Table("video_metadata")

def save_video_metadata(data):
    response = table.put_item(Item=data)
    print("DynamoDB Response:", response)