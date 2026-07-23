import React, { useState, useEffect, memo } from 'react';
import {
  Brain,
  Sparkles,
  Activity,
  RotateCcw,
  AlertTriangle,
  Flame,
  CheckCircle2,
  Moon,
  User,
  Gauge,
  Sliders,
  Briefcase,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

// --- SUB-COMPONENTS FOR MODERN MINIMAL UI ---

const SegmentedToggle = memo(({ label, value, onChange, options }) => {
  return (
    <div className="flex flex-col gap-1.5 font-sans">
      {label && <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</label>}
      <div className="grid grid-flow-col auto-cols-fr gap-1 bg-[#090d16] p-1 rounded-xl border border-white/6">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
              value === opt.value
                ? "bg-purple-600/90 text-white shadow-lg shadow-purple-900/30 border border-purple-400/30"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/3"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
});

const SliderStepperField = memo(({ label, value, onChange, min, max, step = 1, unit = "" }) => {
  return (
    <div className="flex flex-col gap-2 font-sans bg-[#090d16]/80 p-3.5 rounded-xl border border-white/6">
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</label>
        <div className="flex items-center gap-1 bg-black/40 px-2 py-0.5 rounded-md border border-white/8">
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
            className="w-12 bg-transparent text-right text-xs font-bold text-purple-300 focus:outline-none"
          />
          {unit && <span className="text-[10px] text-slate-500 font-medium">{unit}</span>}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full cursor-pointer accent-purple-500"
      />
    </div>
  );
});

const RatingBar = memo(({ label, value, onChange, min = 1, max = 10 }) => {
  const ratings = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  return (
    <div className="flex flex-col gap-2 font-sans bg-[#090d16]/80 p-3.5 rounded-xl border border-white/6">
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</label>
        <span className="text-xs font-bold text-purple-300 bg-purple-950/60 px-2 py-0.5 rounded-md border border-purple-500/20">
          {value} / {max}
        </span>
      </div>
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
        {ratings.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            className={`h-8 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
              value === num
                ? "bg-linear-to-b from-purple-500 to-purple-700 text-white shadow-md shadow-purple-900/40 border border-purple-400/40"
                : "bg-black/40 border border-white/6 text-slate-400 hover:text-slate-200 hover:border-white/10"
            }`}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
});

// --- MAIN PREDICTOR FORM COMPONENT ---

const ModernForm = memo(({ onSubmit, loading, onPresetSelect }) => {
  const [formData, setFormData] = useState({
    Gender: 'Male',
    Age: 30,
    Occupation: 'Software Engineer',
    Sleep_Duration: 7.5,
    Quality_of_Sleep: 8,
    Physical_Activity_Level: 60,
    Daily_Steps: 8000,
    BMI_Category: 'Normal',
    Sleep_Disorder: 'No',
    Heart_Rate: 68,
    Systolic_Pressure: 118,
    Diastolic_Pressure: 78
  });

  const occupations = [
    'Software Engineer',
    'Doctor',
    'Nurse',
    'Engineer',
    'Teacher',
    'Accountant',
    'Lawyer',
    'Manager',
    'Sales Representative',
    'Salesperson',
    'Scientist'
  ];

  const handleFieldChange = (name, val) => {
    setFormData(prev => ({
      ...prev,
      [name]: val
    }));
  };

  const applyPreset = (type) => {
    let preset = {};
    if (type === 'healthy') {
      preset = {
        Gender: 'Female',
        Age: 28,
        Occupation: 'Scientist',
        Sleep_Duration: 8.5,
        Quality_of_Sleep: 9,
        Physical_Activity_Level: 75,
        Daily_Steps: 10000,
        BMI_Category: 'Normal',
        Sleep_Disorder: 'No',
        Heart_Rate: 62,
        Systolic_Pressure: 115,
        Diastolic_Pressure: 75
      };
    } else if (type === 'dev') {
      preset = {
        Gender: 'Male',
        Age: 32,
        Occupation: 'Software Engineer',
        Sleep_Duration: 6.5,
        Quality_of_Sleep: 6,
        Physical_Activity_Level: 45,
        Daily_Steps: 6000,
        BMI_Category: 'Normal',
        Sleep_Disorder: 'No',
        Heart_Rate: 74,
        Systolic_Pressure: 125,
        Diastolic_Pressure: 82
      };
    } else if (type === 'stress') {
      preset = {
        Gender: 'Male',
        Age: 45,
        Occupation: 'Doctor',
        Sleep_Duration: 5.0,
        Quality_of_Sleep: 4,
        Physical_Activity_Level: 20,
        Daily_Steps: 4000,
        BMI_Category: 'Overweight',
        Sleep_Disorder: 'Insomnia',
        Heart_Rate: 88,
        Systolic_Pressure: 142,
        Diastolic_Pressure: 92
      };
    }
    setFormData(preset);
    if (onPresetSelect) onPresetSelect(preset);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 font-sans">
      {/* Quick Presets Bar */}
      <div className="flex items-center justify-between gap-2 bg-[#090d16]/90 p-3 rounded-2xl border border-white/6">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          Quick Profiles:
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => applyPreset('healthy')}
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all cursor-pointer"
          >
            Optimal Vitals
          </button>
          <button
            type="button"
            onClick={() => applyPreset('dev')}
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-500/20 transition-all cursor-pointer"
          >
            Moderate Workload
          </button>
          <button
            type="button"
            onClick={() => applyPreset('stress')}
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-rose-500/10 text-rose-300 border border-rose-500/20 hover:bg-rose-500/20 transition-all cursor-pointer"
          >
            High Pressure
          </button>
        </div>
      </div>

      {/* Card 1: Demographics */}
      <div className="minimal-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <User className="w-4 h-4 text-purple-400" />
            01. Profile & Career
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <SegmentedToggle
            label="Gender"
            value={formData.Gender}
            onChange={(val) => handleFieldChange('Gender', val)}
            options={[
              { label: 'Female', value: 'Female' },
              { label: 'Male', value: 'Male' }
            ]}
          />
          <SliderStepperField
            label="Age"
            value={formData.Age}
            onChange={(val) => handleFieldChange('Age', val)}
            min={18}
            max={85}
            unit="yrs"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Occupation</label>
          <div className="relative">
            <select
              value={formData.Occupation}
              onChange={(e) => handleFieldChange('Occupation', e.target.value)}
              className="w-full bg-[#090d16] border border-white/8 text-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-purple-500 hover:border-white/15 transition-all appearance-none cursor-pointer"
            >
              {occupations.map(occ => (
                <option key={occ} value={occ} className="bg-[#090d16] text-white">
                  {occ}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: Sleep & Rest */}
      <div className="minimal-card p-5 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <Moon className="w-4 h-4 text-emerald-400" />
          02. Sleep Metrics
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <SliderStepperField
            label="Sleep Duration"
            value={formData.Sleep_Duration}
            onChange={(val) => handleFieldChange('Sleep_Duration', val)}
            min={3.0}
            max={12.0}
            step={0.5}
            unit="hrs"
          />
          <SegmentedToggle
            label="Sleep Disorder"
            value={formData.Sleep_Disorder}
            onChange={(val) => handleFieldChange('Sleep_Disorder', val)}
            options={[
              { label: 'None', value: 'No' },
              { label: 'Insomnia', value: 'Insomnia' },
              { label: 'Apnea', value: 'Sleep Apnea' }
            ]}
          />
        </div>

        <RatingBar
          label="Quality of Sleep Rating"
          value={formData.Quality_of_Sleep}
          onChange={(val) => handleFieldChange('Quality_of_Sleep', val)}
          min={1}
          max={10}
        />
      </div>

      {/* Card 3: Vitals & Activity */}
      <div className="minimal-card p-5 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <Activity className="w-4 h-4 text-cyan-400" />
          03. Vitals & Activity
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <SegmentedToggle
            label="BMI Category"
            value={formData.BMI_Category}
            onChange={(val) => handleFieldChange('BMI_Category', val)}
            options={[
              { label: 'Normal', value: 'Normal' },
              { label: 'Overweight', value: 'Overweight' },
              { label: 'Obese', value: 'Obese' }
            ]}
          />
          <SliderStepperField
            label="Resting Heart Rate"
            value={formData.Heart_Rate}
            onChange={(val) => handleFieldChange('Heart_Rate', val)}
            min={45}
            max={140}
            unit="bpm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <SliderStepperField
            label="Systolic Pressure"
            value={formData.Systolic_Pressure}
            onChange={(val) => handleFieldChange('Systolic_Pressure', val)}
            min={80}
            max={200}
            unit="mmHg"
          />
          <SliderStepperField
            label="Diastolic Pressure"
            value={formData.Diastolic_Pressure}
            onChange={(val) => handleFieldChange('Diastolic_Pressure', val)}
            min={50}
            max={120}
            unit="mmHg"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <SliderStepperField
            label="Physical Activity"
            value={formData.Physical_Activity_Level}
            onChange={(val) => handleFieldChange('Physical_Activity_Level', val)}
            min={0}
            max={180}
            step={5}
            unit="mins"
          />
          <SliderStepperField
            label="Daily Steps"
            value={formData.Daily_Steps}
            onChange={(val) => handleFieldChange('Daily_Steps', val)}
            min={500}
            max={25000}
            step={500}
            unit="steps"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-linear-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3.5 px-6 rounded-2xl shadow-xl shadow-purple-950/50 hover:shadow-purple-900/60 focus:outline-none transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:pointer-events-none text-sm tracking-wide"
      >
        <span>Evaluate Stress Index</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
});

// --- MAIN APPLICATION CONTAINER ---

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [rawScore, setRawScore] = useState(null);
  const [stressCategory, setStressCategory] = useState(null);
  const [gaugeScore, setGaugeScore] = useState(0);
  const [backendOnline, setBackendOnline] = useState(null);

  // Check backend health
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
    const interval = setInterval(checkBackend, 60000 * 5);
    return () => clearInterval(interval);
  }, []);

  // Smooth CSS radial gauge stroke offset
  useEffect(() => {
    if (prediction !== null) {
      const timer = setTimeout(() => {
        setGaugeScore(rawScore !== null ? rawScore : prediction);
      }, 50);
      return () => clearTimeout(timer);
    } else {
      setGaugeScore(0);
    }
  }, [prediction, rawScore]);

  const handlePredictSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    setPrediction(null);

    const payload = {
      Age: parseFloat(formData.Age),
      Gender: formData.Gender,
      Occupation: formData.Occupation,
      Sleep_Duration: parseFloat(formData.Sleep_Duration),
      Quality_of_Sleep: parseInt(formData.Quality_of_Sleep),
      Physical_Activity_Level: parseFloat(formData.Physical_Activity_Level),
      Daily_Steps: parseInt(formData.Daily_Steps),
      BMI_Category: formData.BMI_Category,
      Sleep_Disorder: formData.Sleep_Disorder,
      Heart_Rate: parseInt(formData.Heart_Rate),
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
        setRawScore(data.raw_score !== undefined ? data.raw_score : data.predicted_stress_level);
        setStressCategory(data.stress_category || (data.predicted_stress_level <= 4 ? "Low" : data.predicted_stress_level <= 6 ? "Moderate" : "High"));
        setBackendOnline(true);
      } else {
        throw new Error("Invalid response format from server");
      }
    } catch (err) {
      console.error(err);
      setError("Unable to reach prediction server. Please verify backend API.");
      setBackendOnline(false);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPrediction(null);
    setRawScore(null);
    setStressCategory(null);
    setError(null);
  };

  const getStressDetails = (score, category) => {
    if (score <= 4 || category === 'Low') {
      return {
        label: 'Optimal / Low Stress',
        color: '#a855f7',
        strokeColor: '#a855f7',
        glowClass: 'glow-purple',
        badgeBg: 'bg-purple-500/10 border-purple-500/20 text-purple-300',
        summary: 'Balanced physiological state. Your sleep habits, activity metrics, and vital indicators point to low biological tension.',
        tips: [
          'Maintain consistent sleep and wake timing.',
          'Sustain current active steps and workouts.',
          'Keep hydration steady during work shifts.'
        ]
      };
    } else if (score <= 6 || category === 'Moderate') {
      return {
        label: 'Moderate Cognitive Load',
        color: '#10b981',
        strokeColor: '#10b981',
        glowClass: 'glow-emerald',
        badgeBg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300',
        summary: 'Moderate load detected. Subtle fluctuations in sleep quality or blood pressure suggest light cognitive strain.',
        tips: [
          'Discontinue screen use 30 minutes before sleep.',
          'Take brief 5-minute movement breaks every hour.',
          'Limit afternoon caffeine intake.'
        ]
      };
    } else {
      return {
        label: 'Elevated Stress State',
        color: '#f43f5e',
        strokeColor: '#f43f5e',
        glowClass: 'glow-rose',
        badgeBg: 'bg-rose-500/10 border-rose-500/20 text-rose-300',
        summary: 'Heightened biological tension. Vitals, sleep deficit, or physical workload reflect elevated systemic stress.',
        tips: [
          'Prioritize an 8+ hour dark-room sleep cycle.',
          'Perform 5 minutes of deep box breathing twice daily.',
          'Engage in gentle low-impact recovery walks.'
        ]
      };
    }
  };

  const currentDetails = prediction !== null ? getStressDetails(prediction, stressCategory) : null;
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (gaugeScore / 10) * circumference;

  return (
    <div className="min-h-screen bg-[#030508] text-slate-100 flex flex-col font-sans relative overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-900/10 rounded-full blur-3xl pointer-events-none" />

      {/* Modern Minimal Header */}
      <header className="border-b border-white/6 bg-[#030508]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shadow-inner">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold tracking-tight text-white font-sans">
                  STRESS<span className="text-purple-400">.AI</span>
                </h1>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 bg-white/5 border border-white/8 text-slate-400 rounded-md">
                  v2.0 Pipeline
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Biometric Health Inference</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {backendOnline === null ? (
              <span className="flex items-center gap-2 px-3 py-1 bg-white/3 border border-white/6 text-slate-400 rounded-full text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                Connecting
              </span>
            ) : backendOnline ? (
              <span className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Pipeline Ready
              </span>
            ) : (
              <span className="flex items-center gap-2 px-3 py-1 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-full text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                Server Offline
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Grid Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Controls */}
          <section className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-purple-400" />
                Biometric Parameters
              </h2>
              <span className="text-[11px] text-slate-500 font-medium">12 Model Features</span>
            </div>
            <ModernForm onSubmit={handlePredictSubmit} loading={loading} />
          </section>

          {/* Right Column: Prediction Output Card */}
          <section className="lg:col-span-5 lg:sticky lg:top-24">
            <div className={`minimal-card p-6 flex flex-col justify-between min-h-135 animate-fade-in-up ${currentDetails ? currentDetails.glowClass : ''}`}>
              
              {/* Error View */}
              {error && (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="bg-rose-500/10 p-3 rounded-full border border-rose-500/20">
                    <AlertTriangle className="w-8 h-8 text-rose-400" />
                  </div>
                  <h3 className="text-sm font-bold text-white">Pipeline Communication Error</h3>
                  <p className="text-xs text-slate-400 max-w-xs">{error}</p>
                </div>
              )}

              {/* Initial Empty View */}
              {!loading && !error && prediction === null && (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-5">
                  <div className="w-16 h-16 bg-purple-500/10 border border-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400 shadow-inner">
                    <Gauge className="w-8 h-8 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-white">Awaiting Input Vitals</h3>
                    <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                      Select a preset profile or adjust the 12 biometric parameters on the left, then click <strong>Evaluate Stress Index</strong>.
                    </p>
                  </div>
                </div>
              )}

              {/* Loading State */}
              {loading && (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="relative flex items-center justify-center">
                    <div className="w-14 h-14 border-2 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
                    <Sparkles className="w-5 h-5 text-purple-400 absolute animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white">Processing Scikit-Learn Pipeline</h3>
                    <p className="text-xs text-slate-400">Evaluating Random Forest Regressor tree ensemble...</p>
                  </div>
                </div>
              )}

              {/* Active Results View */}
              {!loading && !error && prediction !== null && currentDetails && (
                <div className="flex-1 flex flex-col space-y-6">
                  
                  {/* Results Top Header */}
                  <div className="flex items-center justify-between border-b border-white/6 pb-3">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-purple-400" />
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Inference Complete</span>
                    </div>
                    <span className={`px-3 py-1 border rounded-full text-[11px] font-bold tracking-wide uppercase ${currentDetails.badgeBg}`}>
                      {currentDetails.label}
                    </span>
                  </div>

                  {/* Sleek Gauge Display */}
                  <div className="flex flex-col items-center justify-center py-2 space-y-3">
                    <div className="relative flex items-center justify-center w-52 h-52">
                      <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 200 200">
                        <circle
                          cx="100"
                          cy="100"
                          r={radius}
                          stroke="rgba(255, 255, 255, 0.05)"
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
                      <div className="absolute flex flex-col items-center justify-center text-center p-2 select-none">
                        <span className="text-5xl font-black text-white tracking-tight">
                          {prediction}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">
                          STRESS INDEX
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-slate-300 shadow-sm">
                      <Activity className="w-3.5 h-3.5 text-purple-400" />
                      <span>Raw Score: <strong className="text-white font-bold">{rawScore}</strong> / 10</span>
                    </div>
                  </div>

                  {/* Summary Block */}
                  <div className="bg-black/30 p-4 rounded-xl border border-white/6 space-y-3">
                    <div>
                      <h4 className="text-xs font-bold text-slate-300 mb-1 flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-purple-400" />
                        Biometric Summary
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {currentDetails.summary}
                      </p>
                    </div>

                    <div className="border-t border-white/6 pt-3">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-purple-400" />
                        Recommended Actions
                      </h4>
                      <ul className="space-y-1.5">
                        {currentDetails.tips.map((tip, idx) => (
                          <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: currentDetails.color }} />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="w-full border border-white/8 bg-white/2 hover:bg-white/6 text-slate-300 hover:text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Evaluation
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
