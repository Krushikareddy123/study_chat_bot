import requests
import json

try:
    print("Testing Backend at http://localhost:8001/chat...")
    response = requests.post(
        "http://localhost:8001/chat",
        json={"message": "hello", "history": []}
    )
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
except Exception as e:
    print(f"Error: {e}")
