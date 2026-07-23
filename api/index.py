import os
import joblib
import numpy as np
import pandas as pd
import warnings
from typing import Union, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# Suppress sklearn/pickle version warnings for cleaner output
warnings.filterwarnings("ignore", category=UserWarning)

# Initialize FastAPI app
app = FastAPI(
    title="Stress Level Prediction API",
    description="Backend API for predicting stress levels based on sleep habits and biometric vitals using a trained Random Forest Pipeline."
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the saved model pipeline
model_path = os.path.join(os.path.dirname(__file__), 'stress_level_modal.pkl')
if not os.path.exists(model_path):
    model_path = os.path.join(os.path.dirname(__file__), 'model.pkl')

model = None
try:
    if os.path.exists(model_path):
        model = joblib.load(model_path)
        print(f"Loaded ML model pipeline successfully from {os.path.basename(model_path)}")
    else:
        print("Warning: No trained model file found.")
except Exception as e:
    print(f"Error loading model artifact: {e}")

# Mapping lookups for legacy integer inputs
OCCUPATION_MAP = {
    0: 'Accountant',
    1: 'Doctor',
    2: 'Engineer',
    3: 'Lawyer',
    4: 'Manager',
    5: 'Nurse',
    6: 'Sales Representative',
    7: 'Salesperson',
    8: 'Scientist',
    9: 'Software Engineer',
    10: 'Teacher'
}

BMI_MAP = {
    0: 'Normal',
    1: 'Obese',
    2: 'Overweight'
}

SLEEP_DISORDER_MAP = {
    0: 'Insomnia',
    1: 'No',
    2: 'Sleep Apnea'
}

class PredictionInput(BaseModel):
    Age: float = Field(..., example=30.0)
    Gender: Optional[Union[str, int]] = Field(default="Male", example="Male")
    Is_Male: Optional[int] = Field(default=None, example=1)
    Occupation: Union[str, int] = Field(..., example="Software Engineer")
    Sleep_Duration: float = Field(..., example=7.0)
    Quality_of_Sleep: int = Field(..., example=7)
    Physical_Activity_Level: Optional[float] = Field(default=60.0, example=60.0)
    Daily_Steps: int = Field(..., example=7000)
    BMI_Category: Union[str, int] = Field(..., example="Normal")
    Sleep_Disorder: Union[str, int] = Field(..., example="No")
    Heart_Rate: int = Field(..., example=70)
    Systolic_Pressure: int = Field(..., example=120)
    Diastolic_Pressure: int = Field(..., example=80)

@app.post("/predict")
def predict_stress(data: PredictionInput):
    if model is None:
        raise HTTPException(status_code=500, detail="Model is not loaded on server.")
    
    try:
        # Resolve Gender
        gender_val = data.Gender
        if data.Is_Male is not None:
            gender_val = "Male" if data.Is_Male == 1 else "Female"
        elif isinstance(gender_val, int):
            gender_val = "Male" if gender_val == 1 else "Female"
        
        # Resolve Occupation
        occ_val = data.Occupation
        if isinstance(occ_val, int):
            occ_val = OCCUPATION_MAP.get(occ_val, "Software Engineer")
            
        # Resolve BMI Category
        bmi_val = data.BMI_Category
        if isinstance(bmi_val, int):
            bmi_val = BMI_MAP.get(bmi_val, "Normal")
            
        # Resolve Sleep Disorder
        disorder_val = data.Sleep_Disorder
        if isinstance(disorder_val, int):
            disorder_val = SLEEP_DISORDER_MAP.get(disorder_val, "No")
            
        # Resolve Physical Activity Level
        activity_val = data.Physical_Activity_Level if data.Physical_Activity_Level is not None else 60.0

        # Construct DataFrame matching exact features of rf_pipeline
        sample_df = pd.DataFrame([{
            'Heart Rate': float(data.Heart_Rate),
            'Diastolic Blood Pressure': int(data.Diastolic_Pressure),
            'Age': float(data.Age),
            'Sleep Duration': float(data.Sleep_Duration),
            'Quality of Sleep': int(data.Quality_of_Sleep),
            'Physical Activity Level': float(activity_val),
            'Daily Steps': int(data.Daily_Steps),
            'Systolic Blood Pressure': int(data.Systolic_Pressure),
            'BMI Category': str(bmi_val),
            'Sleep Disorder': str(disorder_val),
            'Gender': str(gender_val),
            'Occupation': str(occ_val)
        }])

        prediction = model.predict(sample_df)[0]
        raw_score = float(np.clip(prediction, 1.0, 10.0))
        rounded_level = int(round(raw_score))

        if rounded_level <= 4:
            category = "Low"
        elif rounded_level <= 6:
            category = "Moderate"
        else:
            category = "High"

        return {
            "status": "success",
            "predicted_stress_level": rounded_level,
            "raw_score": round(raw_score, 2),
            "stress_category": category
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Prediction error: {str(e)}")

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "model_loaded": model is not None,
        "model_file": os.path.basename(model_path) if model_path else None
    }
