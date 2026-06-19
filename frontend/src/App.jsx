import React, { useState, useEffect, memo } from 'react';
import {
  BrainCircuit,
  Sliders,
  Briefcase,
  Activity,
  RotateCcw,
  Info,
  Heart,
  TrendingUp,
  AlertTriangle,
  Flame,
  CheckCircle2
} from 'lucide-react';

// --- STYLED SUB-COMPONENTS FOR HIGH PERFORMANCE & ZERO LAG ---

const NumericStepper = memo(({ label, value, onChange, min, max, step = 1, unit = "" }) => {
  const handleDecrement = () => {
    onChange(Math.max(min, value - step));
  };
  
  const handleIncrement = () => {
    onChange(Math.min(max, value + step));
  };

  return (
    <div className="flex flex-col gap-1.5 font-sans">
      <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</label>
      <div className="flex items-center bg-slate-950/50 border border-slate-900/60 rounded-xl p-1 justify-between shadow-inner hover:border-slate-800 focus-within:border-amethyst/50 transition-all">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={value <= min}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 active:scale-95 transition-all cursor-pointer font-bold select-none text-base disabled:opacity-30 disabled:pointer-events-none"
        >
          -
        </button>
        <div className="flex items-baseline gap-0.5 justify-center">
          <input
            type="number"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              if (!isNaN(val)) {
                onChange(Math.min(max, Math.max(min, val)));
              }
            }}
            className="bg-transparent text-center text-white font-bold text-sm focus:outline-none w-14"
          />
          {unit && <span className="text-[10px] text-slate-500 font-semibold select-none">{unit}</span>}
        </div>
        <button
          type="button"
          onClick={handleIncrement}
          disabled={value >= max}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 active:scale-95 transition-all cursor-pointer font-bold select-none text-base disabled:opacity-30 disabled:pointer-events-none"
        >
          +
        </button>
      </div>
    </div>
  );
});

const RatingSelector = memo(({ label, value, onChange, min = 1, max = 10 }) => {
  const ratings = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  return (
    <div className="flex flex-col gap-1.5 font-sans">
      <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</label>
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1">
        {ratings.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            className={`h-8 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
              value === num
                ? "bg-amethyst text-white shadow-md shadow-amethyst/20 border border-amethyst/50"
                : "bg-slate-950/50 border border-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-900 hover:border-slate-800"
            }`}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
});

const ButtonGroup = memo(({ label, value, onChange, options }) => {
  return (
    <div className="flex flex-col gap-1.5 font-sans">
      <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</label>
      <div className="grid grid-flow-col auto-cols-fr gap-1 bg-slate-950/50 p-1 rounded-xl border border-slate-900/60">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
              value === opt.value
                ? "bg-amethyst text-white shadow-sm shadow-amethyst/25"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
});

// --- SUB-COMPONENT FOR FORM INPUTS (PREVENTS GLOBAL RE-RENDERING) ---

const StressPredictorForm = memo(({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    Is_Male: 1,
    Age: 30,
    Occupation: 9,
    Sleep_Duration: 7.0,
    Quality_of_Sleep: 7,
    BMI_Category: 0,
    Heart_Rate: 70,
    Daily_Steps: 7000,
    Sleep_Disorder: 1,
    Systolic_Pressure: 120,
    Diastolic_Pressure: 80
  });

  const occupations = [
    { name: 'Software Engineer', value: 9 },
    { name: 'Doctor', value: 1 },
    { name: 'Nurse', value: 5 },
    { name: 'Engineer', value: 2 },
    { name: 'Teacher', value: 10 },
    { name: 'Accountant', value: 0 },
    { name: 'Lawyer', value: 3 },
    { name: 'Manager', value: 4 },
    { name: 'Sales Representative', value: 6 },
    { name: 'Salesperson', value: 7 },
    { name: 'Scientist', value: 8 }
  ];

  const handleFieldChange = (name, val) => {
    setFormData(prev => ({
      ...prev,
      [name]: val
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6">
      {/* Group 1: Demographics */}
      <div className="glass-card p-5 space-y-4 shadow-sm">
        <h3 className="text-sm font-semibold text-amethyst flex items-center gap-2 mb-1 font-serif">
          <span className="w-1.5 h-1.5 rounded-full bg-amethyst"></span>
          Profile & Career
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ButtonGroup
            label="Gender"
            value={formData.Is_Male}
            onChange={(val) => handleFieldChange('Is_Male', val)}
            options={[
              { label: 'Female', value: 0 },
              { label: 'Male', value: 1 }
            ]}
          />
          <NumericStepper
            label="Age"
            value={formData.Age}
            onChange={(val) => handleFieldChange('Age', val)}
            min={18}
            max={85}
            unit="yrs"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="occupation-select" className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-sans">
            Occupation
          </label>
          <div className="relative">
            <select
              id="occupation-select"
              value={formData.Occupation}
              onChange={(e) => handleFieldChange('Occupation', parseInt(e.target.value))}
              className="w-full bg-slate-950/50 border border-slate-900/60 text-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-amethyst/50 hover:border-slate-800 transition-all appearance-none cursor-pointer font-sans"
            >
              {occupations.map(occ => (
                <option key={occ.value} value={occ.value} className="bg-[#05070c] text-white">
                  {occ.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
              <Briefcase className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Group 2: Sleep Profile */}
      <div className="glass-card p-5 space-y-4 shadow-sm">
        <h3 className="text-sm font-semibold text-mint flex items-center gap-2 mb-1 font-serif">
          <span className="w-1.5 h-1.5 rounded-full bg-mint"></span>
          Sleep Metrics
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumericStepper
            label="Sleep Duration"
            value={formData.Sleep_Duration}
            onChange={(val) => handleFieldChange('Sleep_Duration', val)}
            min={3.0}
            max={12.0}
            step={0.5}
            unit="hrs"
          />
          <ButtonGroup
            label="Sleep Disorder"
            value={formData.Sleep_Disorder}
            onChange={(val) => handleFieldChange('Sleep_Disorder', val)}
            options={[
              { label: 'None', value: 1 },
              { label: 'Insomnia', value: 0 },
              { label: 'Apnea', value: 2 }
            ]}
          />
        </div>

        <RatingSelector
          label="Quality of Sleep (1 - 10)"
          value={formData.Quality_of_Sleep}
          onChange={(val) => handleFieldChange('Quality_of_Sleep', val)}
          min={1}
          max={10}
        />
      </div>

      {/* Group 3: Physiological Vitals */}
      <div className="glass-card p-5 space-y-4 shadow-sm">
        <h3 className="text-sm font-semibold text-cyan flex items-center gap-2 mb-1 font-serif">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan"></span>
          Biometric Vitals
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ButtonGroup
            label="BMI Category"
            value={formData.BMI_Category}
            onChange={(val) => handleFieldChange('BMI_Category', val)}
            options={[
              { label: 'Normal', value: 0 },
              { label: 'Overweight', value: 2 },
              { label: 'Obese', value: 1 }
            ]}
          />
          <NumericStepper
            label="Heart Rate"
            value={formData.Heart_Rate}
            onChange={(val) => handleFieldChange('Heart_Rate', val)}
            min={45}
            max={140}
            unit="bpm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <NumericStepper
            label="Systolic Pressure"
            value={formData.Systolic_Pressure}
            onChange={(val) => handleFieldChange('Systolic_Pressure', val)}
            min={80}
            max={200}
            unit="mmHg"
          />
          <NumericStepper
            label="Diastolic Pressure"
            value={formData.Diastolic_Pressure}
            onChange={(val) => handleFieldChange('Diastolic_Pressure', val)}
            min={50}
            max={120}
            unit="mmHg"
          />
          <div className="sm:col-span-1">
            <NumericStepper
              label="Daily Steps"
              value={formData.Daily_Steps}
              onChange={(val) => handleFieldChange('Daily_Steps', val)}
              min={500}
              max={25000}
              step={500}
              unit=""
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-linear-to-r from-amethyst to-indigo-800 hover:from-indigo-500 hover:to-amethyst text-white font-semibold py-3 px-4 rounded-xl shadow-md shadow-amethyst/10 focus:outline-none focus:ring-2 focus:ring-amethyst/50 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none font-serif"
      >
        <span>Analyze Biometrics</span>
        <TrendingUp className="w-4 h-4" />
      </button>
    </form>
  );
});

// --- MAIN DASHBOARD CONTAINER ---

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [gaugeScore, setGaugeScore] = useState(0);
  const [backendOnline, setBackendOnline] = useState(null); // null = checking, true = active, false = offline

  // Check backend health status periodically
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch('/health');
        if (response.ok) {
          const data = await response.json();
          if (data.status === 'ok') {
            setBackendOnline(true);
            return;
          }
        }
        setBackendOnline(false);
      } catch (err) {
        setBackendOnline(false);
      }
    };

    checkBackend();
    const interval = setInterval(checkBackend, 60000 * 5); // Check every 5 minutes
    return () => clearInterval(interval);
  }, []);

  // Smooth CSS gauge stroke transition
  useEffect(() => {
    if (prediction !== null) {
      const timer = setTimeout(() => {
        setGaugeScore(prediction);
      }, 50);
      return () => clearTimeout(timer);
    } else {
      setGaugeScore(0);
    }
  }, [prediction]);

  const handlePredictSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    setPrediction(null);

    const payload = {
      Age: parseFloat(formData.Age),
      Occupation: parseInt(formData.Occupation),
      Sleep_Duration: parseFloat(formData.Sleep_Duration),
      Quality_of_Sleep: parseInt(formData.Quality_of_Sleep),
      BMI_Category: parseInt(formData.BMI_Category),
      Heart_Rate: parseInt(formData.Heart_Rate),
      Daily_Steps: parseInt(formData.Daily_Steps),
      Sleep_Disorder: parseInt(formData.Sleep_Disorder),
      Is_Male: parseInt(formData.Is_Male),
      Systolic_Pressure: parseInt(formData.Systolic_Pressure),
      Diastolic_Pressure: parseInt(formData.Diastolic_Pressure)
    };

    try {
      const response = await fetch('/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.status === 'success') {
        setPrediction(data.predicted_stress_level);
        setBackendOnline(true);
      } else {
        throw new Error("Invalid response format from API");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to communicate with prediction model. Please ensure the backend server is running.");
      setBackendOnline(false);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPrediction(null);
    setError(null);
  };

  const getStressDetails = (score) => {
    if (score <= 4) {
      return {
        label: 'Healthy / Low Stress',
        color: '#8b5cf6', // Cyber Amethyst
        strokeColor: '#8b5cf6',
        glowClass: 'glow-ai',
        bgClass: 'bg-amethyst/5 border-amethyst/10 text-amethyst',
        description: 'Excellent biological state. Your lifestyle choices, sleep patterns, and vital indices point to minimal stress. Keep maintaining your routines!',
        tips: [
          'Maintain regular sleep hygiene.',
          'Sustain current physical activity levels.',
          'Ensure consistent hydration.'
        ]
      };
    } else if (score <= 6) {
      return {
        label: 'Moderate Cognitive Load',
        color: '#10b881', // Neural Mint
        strokeColor: '#10b881',
        glowClass: 'glow-dev',
        bgClass: 'bg-mint/5 border-mint/10 text-mint',
        description: 'Moderate pressure indicators detected. Subtle irregularities in rest quality or physiological vital markers show light stress load.',
        tips: [
          'Aim for 30 minutes of screen-free relaxation before bed.',
          'Take brief 5-10 minute walks during work sessions.',
          'Limit caffeine in the late afternoon.'
        ]
      };
    } else {
      return {
        label: 'Elevated Stress State',
        color: '#f43f5e', // Electric Cyan / Rose
        strokeColor: '#f43f5e',
        glowClass: 'glow-design',
        bgClass: 'bg-rose-500/5 border-rose-500/10 text-rose-400',
        description: 'Elevated load detected. Biometric data suggests physical and mental stress indicators are working at peak capacities.',
        tips: [
          'Prioritize solid 8-hour sleep cycles.',
          'Incorporate basic deep breathing exercises daily.',
          'Seek light physical recovery exercises.'
        ]
      };
    }
  };

  const currentDetails = prediction !== null ? getStressDetails(prediction) : null;
  const radius = 80;
  const circumference = 2 * Math.PI * radius; // ~502.65
  const strokeDashoffset = circumference - (gaugeScore / 10) * circumference;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-amethyst selection:text-white relative overflow-hidden font-sans">
      {/* Interactive Noise Overlay */}
      <svg className="fixed inset-0 w-full h-full opacity-[0.015] pointer-events-none z-50">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>

      {/* Sticky Top Nav */}
      <header className="border-b border-slate-900/60 bg-slate-950/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-amethyst/10 p-1.5 rounded-lg border border-amethyst/20">
              <BrainCircuit className="w-5 h-5 text-amethyst" />
            </div>
            <div>
              <h1 className="text-xl font-medium tracking-tight text-white flex items-center gap-1.5 font-serif">
                Stress<span className="bg-linear-to-r from-amethyst to-cyan bg-clip-text text-transparent font-extrabold font-sans">Analyzer</span>
              </h1>
              <p className="text-[10px] text-slate-500 leading-none font-sans">Biometric Inference Interface</p>
            </div>
          </div>
          {backendOnline === null ? (
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 bg-slate-900 border border-slate-800 text-slate-400 rounded-full text-[10px] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              Checking Backend...
            </span>
          ) : backendOnline ? (
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 bg-slate-900 border border-slate-800 text-slate-400 rounded-full text-[10px] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Backend Active
            </span>
          ) : (
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 bg-slate-900 border border-slate-800 text-rose-400 rounded-full text-[10px] font-medium animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
              Backend Offline
            </span>
          )}
        </div>
      </header>

      {/* Main Grid Workspace */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-5 py-6 font-sans">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left: Input Form Panel */}
          <section className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 mb-1 px-1">
              <Sliders className="w-4 h-4 text-amethyst" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-serif">Lifestyle Data Profile</h2>
            </div>
            <StressPredictorForm onSubmit={handlePredictSubmit} loading={loading} />
          </section>

          {/* Right: Results Display Panel */}
          <section className="lg:col-span-5 lg:sticky lg:top-20">
            <div className={`glass-card p-5 shadow-lg flex flex-col justify-center min-h-[500px] animate-scale-in ${currentDetails ? currentDetails.glowClass : ''}`}>
              {error && (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4 space-y-3">
                  <div className="bg-rose-500/5 p-2.5 rounded-full border border-rose-500/10">
                    <AlertTriangle className="w-8 h-8 text-rose-500" />
                  </div>
                  <h3 className="text-sm font-bold text-white font-serif">Interface Error</h3>
                  <p className="text-xs text-slate-400 max-w-xs">{error}</p>
                </div>
              )}

              {!loading && !error && prediction === null && (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4 space-y-5">
                  <div className="relative">
                    <div className="w-14 h-14 bg-amethyst/5 border border-amethyst/10 rounded-full flex items-center justify-center text-amethyst animate-pulse">
                      <Heart className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-white font-serif">Awaiting Input Profile</h3>
                    <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                      Configure your clinical biometrics and sleep variables in the left panel, then submit for analysis.
                    </p>
                  </div>
                </div>
              )}

              {loading && (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4 space-y-4 font-sans">
                  <div className="relative flex items-center justify-center">
                    <div className="w-12 h-12 border-2 border-amethyst/10 border-t-amethyst rounded-full animate-spin"></div>
                    <BrainCircuit className="w-4 h-4 text-amethyst absolute animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white font-serif">Inference Engine Active</h3>
                    <p className="text-xs text-slate-400">Classifying stress index indicators...</p>
                  </div>
                </div>
              )}

              {!loading && !error && prediction !== null && currentDetails && (
                <div className="flex-1 flex flex-col space-y-5 animate-fade-in font-sans">
                  {/* Results Header */}
                  <div className="flex items-center justify-between border-b border-slate-900/60 pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-white flex items-center gap-1.5 font-serif">
                        <Activity className="w-4 h-4 text-amethyst" />
                        Inference Output
                      </h3>
                    </div>
                    <span className={`px-2.5 py-0.5 border rounded-full text-[10px] font-bold tracking-wide uppercase font-sans ${currentDetails.bgClass}`}>
                      {currentDetails.label}
                    </span>
                  </div>

                  {/* Circular Gauge */}
                  <div className="flex justify-center items-center py-2">
                    <div className="relative flex items-center justify-center w-[170px] h-[170px]">
                      <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 200 200">
                        <circle
                          cx="100"
                          cy="100"
                          r={radius}
                          stroke="#0b0f19"
                          strokeWidth="10"
                          fill="transparent"
                        />
                        <circle
                          cx="100"
                          cy="100"
                          r={radius}
                          stroke={currentDetails.strokeColor}
                          strokeWidth="10"
                          strokeDasharray={circumference}
                          strokeDashoffset={strokeDashoffset}
                          strokeLinecap="round"
                          fill="transparent"
                          className="transition-all duration-700 ease-out"
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center justify-center text-center">
                        <span className="text-4xl font-extrabold text-white font-sans">
                          {prediction}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-0.5 font-sans">
                          Index / 10
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Insight Details */}
                  <div className="glass-card bg-slate-950/20 p-4 space-y-3.5">
                    <div>
                      <h4 className="text-xs font-bold flex items-center gap-1.5 mb-1 text-amethyst font-serif">
                        <Info className="w-3.5 h-3.5" />
                        Biological Status
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">
                        {currentDetails.description}
                      </p>
                    </div>

                    <div className="border-t border-slate-900/60 pt-3">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1 font-serif">
                        <Flame className="w-3 h-3 text-amethyst" />
                        Targeted Interventions
                      </h4>
                      <ul className="space-y-1.5">
                        {currentDetails.tips.map((tip, idx) => (
                          <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed font-sans">
                            <CheckCircle2
                              className="w-3.5 h-3.5 mt-0.5 shrink-0"
                              style={{ color: currentDetails.color }}
                            />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="w-full border border-slate-900 hover:bg-slate-900 hover:border-slate-800 text-slate-400 hover:text-white font-semibold py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer font-serif"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Dashboard
                  </button>
                </div>
              )}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default App;
