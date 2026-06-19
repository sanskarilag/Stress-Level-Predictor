# Stress Level Predictor — AI Health Dashboard

A premium, fullstack dashboard designed to predict cognitive and biological stress levels based on user sleep habits and physiological biometric vitals. Built with React (Vite) and Python (FastAPI), featuring a **Cybernetic Obsidian Aesthetic** and serverless hosting support for Vercel.

---

## 🎨 Design System: Cybernetic Obsidian Aesthetic

The dashboard implements a customized premium obsidian style with dark foundations, glowing container borders, and sleek, performant transitions.

*   **Typography**: Loads **Inter** (`font-sans`) for structural UI elements, forms, and numerical representations, paired with **Playfair Display** (`font-serif`) for headers and section titles.
*   **Obsidian Color Palette**: Set up using Tailwind CSS v4 OKLCH variables:
    *   *Background*: Deep Obsidian Dark `oklch(10% 0.015 250)`
    *   *Foreground*: Crispy Off-White `oklch(98% 0.005 250)`
    *   *Accents*: **Cyber Amethyst** (AI/ML Accent), **Neural Mint** (Dev Accent), and **Electric Cyan** (Design Accent).
*   **Glassmorphic Cards**: Layout cards use 0.02 opacity glass backdrops with `backdrop-filter: blur(16px) saturate(120%)` and soft lift translations on hover.
*   **Dynamic Neural Glows**: The results panel dynamically updates its glow color depending on the predicted stress level:
    *   *Healthy/Low Stress (<=4)*: Violet Amethyst Glow (`glow-ai`)
    *   *Moderate Stress (<=6)*: Logic Green Mint Glow (`glow-dev`)
    *   *Elevated Stress (>6)*: High rose/red highlight Glow (`glow-design`)
*   **Fractal Noise Overlay**: Soft analog micro-grain texture layered globally via a fixed, pointer-events-free SVG filter.

---

## 🏗️ Project Monorepo Structure

```
├── api/                   # Vercel Serverless Functions (Python Backend)
│   ├── index.py           # FastAPI entrypoint
│   ├── requirements.txt   # Python dependency config
│   ├── scaler.pkl         # Trained data preprocessing scaler
│   └── stress_level_model.pkl # Trained Random Forest prediction model
├── frontend/              # Frontend React Application
│   ├── src/
│   │   ├── App.jsx        # Dashboard logic, polling checks, and layout
│   │   ├── index.css      # Tailwind imports, theme extensions, custom styles
│   │   └── main.jsx       # React entry
│   ├── vite.config.js     # Vite dev server and API proxy configuration
│   └── package.json       # Frontend scripts and dependencies
├── vercel.json            # Vercel serverless routing rules
├── package.json           # Monorepo root script and build pipeline
└── README.md              # Documentation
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

## ☁️ Vercel Deployment

This repository is pre-configured to build and host the entire fullstack application on Vercel under a single domain.

1. **Vercel Git Integration (Recommended)**: Import the repository to Vercel. It will automatically detect root configurations and deploy:
   * **Build Command**: `npm run build` (runs npm installs and Vite compilation).
   * **Output Directory**: `frontend/dist`.
   * **Routes**: `/predict` and `/health` are routed as serverless function endpoints, while other paths serve static React assets.
2. **Vercel CLI**: Alternatively, run `vercel` in the project root folder.
