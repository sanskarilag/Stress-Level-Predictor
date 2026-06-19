import os
import joblib
import numpy as np
import warnings
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Suppress sklearn/pickle version warnings for cleaner output
warnings.filterwarnings("ignore", category=UserWarning)

# Initialize FastAPI app
app = FastAPI(
    title="Stress Level Prediction API",
    description="Backend API for predicting stress levels based on sleep and lifestyle factors."
)

# Enable CORS for frontend flexibility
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

# Define the input data model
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
    # Prepare the input features in the correct order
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

    # Preprocess the input using the loaded scaler
    scaled_features = scaler_loaded.transform(features)

    # Generate prediction
    prediction = model.predict(scaled_features)

    return {
        "status": "success",
        "predicted_stress_level": int(prediction[0])
    }

# Serve static frontend files
frontend_dist = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend", "dist"))
static_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "static"))

# Mount assets directories dynamically if they exist
if os.path.exists(os.path.join(frontend_dist, "assets")):
    app.mount("/assets", StaticFiles(directory=os.path.join(frontend_dist, "assets")), name="assets")

if os.path.exists(static_dir):
    app.mount("/static", StaticFiles(directory=static_dir), name="static")

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.get("/")
def read_root():
    dist_index = os.path.join(frontend_dist, "index.html")
    if os.path.exists(dist_index):
        return FileResponse(dist_index)
    static_index = os.path.join(static_dir, "index.html")
    if os.path.exists(static_index):
        return FileResponse(static_index)
    return {"message": "Stress Level Prediction API is active. Frontend is not built."}

# Catch-all route to serve other files in frontend/dist or static
@app.get("/{path:path}")
def read_file(path: str):
    dist_file = os.path.join(frontend_dist, path)
    if os.path.exists(dist_file) and os.path.isfile(dist_file):
        return FileResponse(dist_file)
    static_file = os.path.join(static_dir, path)
    if os.path.exists(static_file) and os.path.isfile(static_file):
        return FileResponse(static_file)
    return {"message": f"Path '{path}' not found."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
