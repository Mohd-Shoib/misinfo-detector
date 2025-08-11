def predict_text(text):
    prediction = "Fake"
    confidence = 0.87
    explanation = [
        {"word": "miracle", "importance": 0.23},
        {"word": "cure", "importance": 0.19}
    ]
    return prediction, confidence, explanation
