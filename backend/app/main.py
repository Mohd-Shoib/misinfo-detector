from fastapi import FastAPI
from pydantic import BaseModel
from models.predictor import predict_text

app = FastAPI(title="AI Misinformation Detector", version="1.0")

class TextInput(BaseModel):
    text: str

@app.post("/predict")
async def predict(input_data: TextInput):
    prediction, confidence, explanation = predict_text(input_data.text)
    return {
        "prediction": prediction,
        "confidence": confidence,
        "explanation": explanation
    }

@app.get("/")
async def root():
    return {"message": "Misinformation Detector API is running"}
