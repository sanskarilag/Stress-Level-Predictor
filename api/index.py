import os
import joblib
import numpy as np
import warnings
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Suppress sklearn/pickle version warnings for cleaner output
warnings.filterwarnings("ignore", category=UserWarning)

# Initialize FastAPI app
app = FastAPI(
    title="Stress Level Prediction API",
    description="Backend API for predicting stress levels based on sleep and lifestyle factors."
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the saved model and scaler
model_path = os.path.join(os.path.dirname(__file__), 'stress_level_model.pkl')
scaler_path = os.path.join(os.path.dirname(__file__), 'scaler.pkl')

try:
    model = joblib.load(model_path)
    scaler_loaded = joblib.load(scaler_path)
    print("Model and Scaler loaded successfully.")
except Exception as e:
    print(f"Error loading artifacts: {e}")

class PredictionInput(BaseModel):
    Age: float
    Occupation: int
    Sleep_Duration: float
    Quality_of_Sleep: int
    BMI_Category: int
    Heart_Rate: int
    Daily_Steps: int
    Sleep_Disorder: int
    Is_Male: int
    Systolic_Pressure: int
    Diastolic_Pressure: int

@app.post("/predict")
def predict_stress(data: PredictionInput):
    features = np.array([[
        data.Age,
        data.Occupation,
        data.Sleep_Duration,
        data.Quality_of_Sleep,
        data.BMI_Category,
        data.Heart_Rate,
        data.Daily_Steps,
        data.Sleep_Disorder,
        data.Is_Male,
        data.Systolic_Pressure,
        data.Diastolic_Pressure
    ]])
    
    scaled_features = scaler_loaded.transform(features)
    prediction = model.predict(scaled_features)
    
    return {
        "status": "success",
        "predicted_stress_level": int(prediction[0])
    }

@app.get("/health")
def health_check():
    return {"status": "ok"}
