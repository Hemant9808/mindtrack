from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware # Import CORS
from pydantic import BaseModel
from transformers import pipeline

# --- 1. Setup ---

# Load the model only ONCE when the server starts
print("Loading AI model...")
classifier = pipeline(
    task="text-classification", 
    model="SamLowe/roberta-base-go_emotions", 
    top_k=None # Get scores for all 28 emotions
)
print("Model loaded. API is ready.")

# Create your main web application
app = FastAPI()

# --- 2. Add CORS Middleware ---
# This allows your React app to make requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173", # Your React app's address
        "http://127.0.0.1:5173",
        "http://localhost:8080",  # <-- ADD THIS LINE
        "http://127.0.0.1:8080"
    ],
    allow_credentials=True,
    allow_methods=["*"], # Allow all methods (GET, POST, etc.)
    allow_headers=["*"], # Allow all headers
)

# --- 3. Define Request Format ---
# This tells the API what to expect from React
class EmotionRequest(BaseModel):
    text_to_analyze: str

# --- 4. Create the API Endpoint ---
@app.post("/analyze-emotion") 
def analyze_emotion(request: EmotionRequest):
    """
    Takes a sentence and returns the emotion analysis.
    """
    print(f"Analyzing text: {request.text_to_analyze}")

    # Run the same analysis as your desktop script
    predictions = classifier(request.text_to_analyze)[0]

    # Return the results as JSON
    return {"analysis": predictions}


# --- 5. Start the server (so it keeps running and listens on port 8000) ---
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)