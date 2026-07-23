# Stress Level Predictor — AI Health Dashboard

A premium, fullstack dashboard designed to predict cognitive and biological stress levels based on user sleep habits, physical activity levels, and physiological biometric vitals. Built with React (Vite) and Python (FastAPI), powered by a **Scikit-Learn Machine Learning Pipeline** (`stress_level_modal.pkl`) with **~96.2% $R^2$ accuracy**, featuring a **Cybernetic Obsidian Aesthetic** and serverless hosting support for Vercel.

---

## 🤖 Machine Learning Model Pipeline (`stress_level_modal.pkl`)

The core prediction engine is built using an end-to-end `ColumnTransformer` + `RandomForestRegressor` Scikit-Learn pipeline trained on the *Sleep Health and Lifestyle Dataset*.

### Evaluated Features (12 Total Biometric Parameters)

1. **Gender**: `Male` / `Female`
2. **Age**: Numerical (18 – 85 years)
3. **Occupation**: 11 target professions (Software Engineer, Doctor, Nurse, Engineer, Teacher, Accountant, Lawyer, Manager, Sales Representative, Salesperson, Scientist)
4. **Sleep Duration**: Hours of rest per day (3.0 – 12.0 hrs)
5. **Quality of Sleep**: Subjective rating scale (1 – 10)
6. **Physical Activity Level**: Daily active duration (0 – 180 minutes)
7. **Daily Steps**: Step count per day (500 – 25,000 steps)
8. **BMI Category**: `Normal`, `Overweight`, `Obese`
9. **Sleep Disorder**: `No` (None), `Insomnia`, `Sleep Apnea`
10. **Heart Rate**: Resting vitals (45 – 140 bpm)
11. **Systolic Blood Pressure**: Vitals (80 – 200 mmHg)
12. **Diastolic Blood Pressure**: Vitals (50 – 120 mmHg)

---

## 🎨 Design System: Cybernetic Obsidian Aesthetic

The dashboard implements a customized premium obsidian style with dark foundations, glowing container borders, and sleek, performant transitions.

* **Typography**: Loads **Plus Jakarta Sans** and **Inter** (`font-sans`) for modern structural UI elements and numerical representations.
* **Obsidian Color Palette**: Set up using Tailwind CSS v4 variables.
* **Glassmorphic Cards**: Layout cards use opacity glass backdrops with `backdrop-filter: blur(20px)` and soft lift translations on hover.
* **Dynamic Neural Glows**: The results panel dynamically updates its glow color depending on the predicted stress level (`glow-purple`, `glow-emerald`, `glow-rose`).

---

## 🏗️ Project Monorepo Structure

```text
├── api/                           # Vercel Serverless Functions (Python Backend)
│   ├── index.py                   # FastAPI entrypoint & Pipeline inference engine
│   ├── requirements.txt           # Python dependency config (FastAPI, Pandas, Sklearn, Joblib)
│   ├── stress_level_modal.pkl     # Trained ML Pipeline model (ColumnTransformer + RandomForest)
│   └── Sleep_health_and_lifestyle_dataset.csv # Reference dataset
├── frontend/                      # Frontend React Application
│   ├── src/
│   │   ├── App.jsx                # Dashboard logic, state management, stepper & gauge UI
│   │   ├── index.css              # Tailwind imports, OKLCH tokens, keyframes
│   │   └── main.jsx               # React entrypoint
│   ├── vite.config.js             # Vite dev server and API proxy configuration
│   └── package.json               # Frontend scripts and dependencies
├── vercel.json                    # Vercel serverless routing rules
├── package.json                   # Monorepo root script and build pipeline
└── README.md                      # Project Documentation
```

---

## ⚡ Local Development Setup

To run both the frontend and backend locally for development:

### 1. Backend Server Setup

From the project root:

1. Create a virtual environment and activate it:

   ```bash
   python -m venv .venv
   .venv\Scripts\activate      # Windows
   source .venv/bin/activate    # macOS/Linux
   ```

2. Install Python dependencies:

   ```bash
   pip install -r api/requirements.txt
   ```

3. Start the FastAPI development server:

   ```bash
   uvicorn api.index:app --reload --port 8000
   ```

### 2. Frontend App Setup

Open a separate terminal window at the project root:

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install node packages:

   ```bash
   npm install
   ```

3. Start the Vite dev server:

   ```bash
   npm run dev
   ```

4. Access the dashboard locally at `http://localhost:5173`. API calls are automatically proxied to the FastAPI server running on `http://127.0.0.1:8000`.

---

## 🔌 API Endpoint Reference

### `POST /predict`

Submit biometric input values to receive a stress prediction score.

**Sample Request Body**:

```json
{
  "Age": 30,
  "Gender": "Male",
  "Occupation": "Software Engineer",
  "Sleep_Duration": 7.5,
  "Quality_of_Sleep": 8,
  "Physical_Activity_Level": 60,
  "Daily_Steps": 8000,
  "BMI_Category": "Normal",
  "Sleep_Disorder": "No",
  "Heart_Rate": 68,
  "Systolic_Pressure": 118,
  "Diastolic_Pressure": 78
}
```

**Sample Response**:

```json
{
  "status": "success",
  "predicted_stress_level": 5,
  "raw_score": 4.92,
  "stress_category": "Moderate"
}
```

---

## ☁️ Vercel Deployment

This repository is pre-configured to build and host the entire fullstack application on Vercel under a single domain.

1. **Vercel Git Integration (Recommended)**: Import the repository to Vercel. It will automatically detect root configurations and deploy:

   * **Build Command**: `npm run build` (runs npm installs and Vite compilation).
   * **Output Directory**: `frontend/dist`.
   * **Routes**: `/predict` and `/health` are routed as serverless function endpoints, while other paths serve static React assets.

2. **Vercel CLI**: Alternatively, run `vercel` in the project root folder.
