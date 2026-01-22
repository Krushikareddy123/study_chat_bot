import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from dotenv import load_dotenv
from groq import Groq
from backend.prompts import SYSTEM_PROMPT
from fastapi.middleware.cors import CORSMiddleware

# Load environment variables
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), '../.env'))

API_KEY = os.getenv("Bot_API_KEY")

if not API_KEY:
    raise ValueError("Bot_API_KEY is missing in .env file")

client = Groq(api_key=API_KEY)

app = FastAPI()

# CORS for Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    history: List[Message] = []

@app.get("/")
def read_root():
    return {"status": "CareerMate Backend is running"}

@app.post("/chat")
async def chat_endpoint(request: ChatRequest):
    try:
        user_input = request.message
        history = request.history

        # Construct messages for Groq
        messages = [{"role": "system", "content": SYSTEM_PROMPT}]
        
        # Append history
        # (Be careful with potential context length limits, but for text it's usually fine)
        messages.extend([msg.dict() for msg in history])
        
        # Append current user message
        messages.append({"role": "user", "content": user_input})

        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile", # Updated to supported model
            messages=messages,
            temperature=0.7,
            max_tokens=1024,
            top_p=1,
            stream=False,
            stop=None,
        )

        bot_reply = completion.choices[0].message.content
        return {"reply": bot_reply}

    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
