import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplet, Beaker, RotateCcw, Play, Pause, Plus, CheckCircle2, 
  XCircle, Info, HelpCircle, Activity, ChevronRight, FileSpreadsheet 
} from 'lucide-react';
import { WaterSample, SimStep, LabRecord } from '../types';
import { WATER_SAMPLES } from '../data';

interface LabSimulatorProps {
  onAddRecord: (record: LabRecord) => void;
}

export default function LabSimulator({ onAddRecord }: LabSimulatorProps) {
  // Core simulation state
  const [selectedSample, setSelectedSample] = useState<WaterSample>(WATER_SAMPLES[1]); // Default to Tap Water
  const [simStep, setSimStep] = useState<SimStep>('SELECT_SAMPLE');
  const [edtaVolume, setEdtaVolume] = useState<number>(0); // in mL
  const [isFlowing, setIsFlowing] = useState<boolean>(false);
  const [bufferAdded, setBufferAdded] = useState<boolean>(false);
  const [indicatorAdded, setIndicatorAdded] = useState<boolean>(false);
  
  // Animation/Visual states
  const [dripActive, setDripActive] = useState<boolean>(false);
  const [isSwirling, setIsSwirling] = useState<boolean>(false);
  
  // Calculation / verification state
  const [userPpmInput, setUserPpmInput] = useState<string>('');
  const [hasCheckedAnswer, setHasCheckedAnswer] = useState<boolean>(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);
  const [showCalculationHint, setShowCalculationHint] = useState<boolean>(false);
  const [isSavedToNotebook, setIsSavedToNotebook] = useState<boolean>(false);

  // References
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Helper: calculate flask liquid color based on titration progress
  const getFlaskColor = () => {
    if (!indicatorAdded) return 'rgba(243, 244, 246, 0.6)'; // Clear/Colorless
    if (simStep === 'ADD_INDICATOR') return '#991b1b'; // Base Wine Red before titrating

    const endpoint = selectedSample.trueEndpointVolume;
    const progress = edtaVolume / endpoint;

    if (progress < 0.85) {
      return '#991b1b'; // Stable wine red
    } else if (progress >= 1.1) {
      return '#2563eb'; // Over-titrated dark steel blue
    } else if (progress >= 1.0) {
      return '#1d4ed8'; // End-point steel blue
    } else {
      // Interpolate wine-red (#991b1b, rgb(153,27,27)) to steel blue (#1d4ed8, rgb(29,78,216))
      const factor = (progress - 0.85) / 0.15; // 0 to 1
      const r = Math.round(153 - (153 - 29) * factor);
      const g = Math.round(27 + (78 - 27) * factor);
      const b = Math.round(27 + (216 - 27) * factor);
      return `rgb(${r}, ${g}, ${b})`;
    }
  };

  // Titration flow loop
  useEffect(() => {
    if (isFlowing && simStep === 'TITRATE') {
      setDripActive(true);
      setIsSwirling(true);
      timerRef.current = setInterval(() => {
        setEdtaVolume((prev) => {
          const next = parseFloat((prev + 0.05).toFixed(2));
          // If we titrate way past 50mL (capacity), stop
          if (next >= 50) {
            setIsFlowing(false);
            return 50;
          }
          return next;
        });
      }, 150); // One drop (0.05 mL) every 150ms
    } else {
      setDripActive(false);
      setIsSwirling(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isFlowing, simStep]);

  // Check end-point automatically as volume increases
  useEffect(() => {
    if (simStep === 'TITRATE') {
      const endpoint = selectedSample.trueEndpointVolume;
      if (edtaVolume >= endpoint && edtaVolume - 0.05 < endpoint) {
        // Just crossed or reached endpoint! Provide visual cue but let them continue or stop
      }
    }
  }, [edtaVolume, simStep, selectedSample]);

  // Handles adding single drop of EDTA (0.05 mL)
  const handleSingleDrop = () => {
    if (simStep !== 'TITRATE') return;
    setDripActive(true);
    setIsSwirling(true);
    setTimeout(() => {
      setDripActive(false);
      setIsSwirling(false);
    }, 200);

    setEdtaVolume((prev) => parseFloat((prev + 0.05).toFixed(2)));
  };

  // Reset the simulator to initial state or retry
  const handleReset = () => {
    setIsFlowing(false);
    setEdtaVolume(0);
    setBufferAdded(false);
    setIndicatorAdded(false);
    setSimStep('SELECT_SAMPLE');
    setUserPpmInput('');
    setHasCheckedAnswer(false);
    setIsAnswerCorrect(null);
    setShowCalculationHint(false);
    setIsSavedToNotebook(false);
  };

  // Proceed to next step in pre-requisites
  const handleNextStep = () => {
    if (simStep === 'SELECT_SAMPLE') {
      setSimStep('ADD_BUFFER');
    } else if (simStep === 'ADD_BUFFER') {
      if (bufferAdded) {
        setSimStep('ADD_INDICATOR');
      }
    } else if (simStep === 'ADD_INDICATOR') {
      if (indicatorAdded) {
        setSimStep('TITRATE');
      }
    } else if (simStep === 'TITRATE') {
      setSimStep('COMPLETED');
    }
  };

  // Verify user's CaCO3 hardness calculation
  const handleVerifyCalculation = () => {
    const inputNum = parseFloat(userPpmInput);
    if (isNaN(inputNum)) return;

    // Formula: Hardness = (V_EDTA * 0.01 * 100,090) / 50 = V_EDTA * 20.018
    const actualHardness = parseFloat((edtaVolume * 20.018).toFixed(1));
    const percentError = Math.abs(inputNum - actualHardness) / actualHardness;

    setHasCheckedAnswer(true);
    // Allow up to 3% deviation for student math rounding
    if (percentError <= 0.03 || Math.abs(inputNum - selectedSample.expectedHardness) < 5) {
      setIsAnswerCorrect(true);
    } else {
      setIsAnswerCorrect(false);
    }
  };

  // Save the run to the digital lab notebook
  const handleSaveToNotebook = () => {
    if (isSavedToNotebook) return;
    const actualHardness = parseFloat((edtaVolume * 20.018).toFixed(1));
    const userValue = parseFloat(userPpmInput) || 0;

    const record: LabRecord = {
      id: `record-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sampleName: selectedSample.name,
      sampleVolume: 50,
      edtaConcentration: 0.01,
      edtaVolumeUsed: edtaVolume,
      calculatedHardness: userValue,
      actualHardness: actualHardness,
      isCorrect: isAnswerCorrect ?? false
    };

    onAddRecord(record);
    setIsSavedToNotebook(true);
  };

  return (
    <div id="lab-simulator-card" className="bg-[#FDFCF8] border-2 border-[#1A1A1A] overflow-hidden">
      {/* Header bar */}
      <div className="bg-[#1A1A1A] px-6 py-4 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-stone-800 border border-stone-700">
            <Beaker className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h2 className="font-serif italic text-lg tracking-wide">Interactive Titration Desk</h2>
            <p className="text-[10px] font-sans uppercase tracking-widest text-stone-400">Virtual Water Hardness Determination (EDTA Complexometry)</p>
          </div>
        </div>
        <button 
          id="btn-reset-simulator"
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 transition border border-stone-700 text-xs font-sans uppercase tracking-widest font-bold"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Desk
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-stone-200">
        {/* Left column: Lab Prep & Instructions */}
        <div className="lg:col-span-4 p-6 flex flex-col justify-between bg-stone-50/50">
          <div>
            <h3 className="font-sans font-bold text-[#1A1A1A] text-xs tracking-widest uppercase mb-4 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-stone-700" />
              Experiment Checklist
            </h3>

            {/* Step Timeline Indicator */}
            <div className="space-y-6">
              {/* Step 1: Selection */}
              <div id="timeline-step-select" className={`flex gap-3 items-start ${simStep !== 'SELECT_SAMPLE' ? 'opacity-60' : ''}`}>
                <div className={`w-6 h-6 rounded-none flex items-center justify-center shrink-0 text-xs font-sans font-bold ${
                  simStep !== 'SELECT_SAMPLE' ? 'bg-stone-200 text-stone-800' : 'bg-[#1A1A1A] text-white'
                }`}>
                  1
                </div>
                <div className="space-y-1 w-full">
                  <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A]">Select Water Sample</h4>
                  {simStep === 'SELECT_SAMPLE' && (
                    <div className="pt-2 space-y-2">
                      <select 
                        id="select-water-sample"
                        value={selectedSample.id}
                        onChange={(e) => {
                          const sample = WATER_SAMPLES.find(s => s.id === e.target.value);
                          if (sample) setSelectedSample(sample);
                        }}
                        className="w-full bg-white border border-[#1A1A1A] rounded-none p-2 text-xs font-sans text-[#1A1A1A] focus:outline-none"
                      >
                        {WATER_SAMPLES.map(sample => (
                          <option key={sample.id} value={sample.id}>{sample.name}</option>
                        ))}
                      </select>
                      <p className="text-xs font-serif italic text-stone-600 leading-relaxed bg-stone-100 p-3 border border-stone-200">
                        {selectedSample.description} <br />
                        <span className="font-sans font-bold uppercase text-[10px] text-stone-500 tracking-wider">Origin:</span> {selectedSample.origin}
                      </p>
                      <button
                        id="btn-confirm-sample"
                        onClick={handleNextStep}
                        className="w-full py-2.5 bg-[#1A1A1A] hover:bg-stone-800 text-white rounded-none text-xs font-sans uppercase tracking-widest font-bold transition flex items-center justify-center gap-1 mt-2"
                      >
                        Confirm Water Sample
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  {simStep !== 'SELECT_SAMPLE' && (
                    <p className="text-xs font-serif italic text-stone-500">Selected: {selectedSample.name}</p>
                  )}
                </div>
              </div>

              {/* Step 2: Buffer */}
              <div id="timeline-step-buffer" className={`flex gap-3 items-start ${simStep === 'SELECT_SAMPLE' ? 'opacity-30' : simStep !== 'ADD_BUFFER' ? 'opacity-60' : ''}`}>
                <div className={`w-6 h-6 rounded-none flex items-center justify-center shrink-0 text-xs font-sans font-bold ${
                  simStep === 'SELECT_SAMPLE' ? 'bg-stone-100 text-stone-400' :
                  simStep !== 'ADD_BUFFER' ? 'bg-stone-200 text-stone-800' : 'bg-[#1A1A1A] text-white'
                }`}>
                  2
                </div>
                <div className="space-y-1 w-full">
                  <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A]">Add Ammonium Buffer (pH 10)</h4>
                  {simStep === 'ADD_BUFFER' && (
                    <div className="pt-2 space-y-2">
                      <p className="text-xs font-serif text-stone-600 leading-relaxed">
                        Add <span className="font-sans font-semibold text-stone-800">2.0 mL of Ammonia Buffer</span> to maintain solution pH at approximately 10.0, vital for indicator stability.
                      </p>
                      {!bufferAdded ? (
                        <button
                          id="btn-add-buffer"
                          onClick={() => setBufferAdded(true)}
                          className="w-full py-2.5 bg-white hover:bg-stone-50 text-[#1A1A1A] border-2 border-[#1A1A1A] rounded-none text-xs font-sans uppercase tracking-widest font-bold transition flex items-center justify-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5 text-stone-800" />
                          Dispense 2 mL Buffer
                        </button>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 text-xs font-sans uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 p-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            Buffer Added!
                          </div>
                          <button
                            id="btn-buffer-next"
                            onClick={handleNextStep}
                            className="w-full py-2.5 bg-[#1A1A1A] hover:bg-stone-800 text-white rounded-none text-xs font-sans uppercase tracking-widest font-bold transition flex items-center justify-center gap-1"
                          >
                            Proceed to Indicator
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                  {bufferAdded && simStep !== 'ADD_BUFFER' && (
                    <p className="text-xs text-emerald-700 font-sans font-medium uppercase tracking-wider text-[10px]">✓ Buffer Added (2.0 mL)</p>
                  )}
                </div>
              </div>

              {/* Step 3: Indicator */}
              <div id="timeline-step-indicator" className={`flex gap-3 items-start ${
                simStep === 'SELECT_SAMPLE' || simStep === 'ADD_BUFFER' ? 'opacity-30' : simStep !== 'ADD_INDICATOR' ? 'opacity-60' : ''
              }`}>
                <div className={`w-6 h-6 rounded-none flex items-center justify-center shrink-0 text-xs font-sans font-bold ${
                  (simStep === 'SELECT_SAMPLE' || simStep === 'ADD_BUFFER') ? 'bg-stone-100 text-stone-400' :
                  simStep !== 'ADD_INDICATOR' ? 'bg-stone-200 text-stone-800' : 'bg-[#1A1A1A] text-white'
                }`}>
                  3
                </div>
                <div className="space-y-1 w-full">
                  <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A]">Add EBT Indicator</h4>
                  {simStep === 'ADD_INDICATOR' && (
                    <div className="pt-2 space-y-2">
                      <p className="text-xs font-serif text-stone-600 leading-relaxed">
                        Add a pinch of <span className="font-sans font-semibold text-rose-700">Eriochrome Black T (EBT)</span> indicator. It forms a wine-red complex with free Calcium and Magnesium ions.
                      </p>
                      {!indicatorAdded ? (
                        <button
                          id="btn-add-indicator"
                          onClick={() => setIndicatorAdded(true)}
                          className="w-full py-2.5 bg-white hover:bg-stone-50 text-[#1A1A1A] border-2 border-[#1A1A1A] rounded-none text-xs font-sans uppercase tracking-widest font-bold transition flex items-center justify-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5 text-stone-800" />
                          Add EBT Indicator
                        </button>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 text-xs text-rose-900 font-sans uppercase tracking-wider bg-rose-50 border border-rose-200 p-2.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-rose-800 animate-pulse"></div>
                            EBT Added (Solution: Wine Red)
                          </div>
                          <button
                            id="btn-indicator-next"
                            onClick={handleNextStep}
                            className="w-full py-2.5 bg-[#1A1A1A] hover:bg-stone-800 text-white rounded-none text-xs font-sans uppercase tracking-widest font-bold transition flex items-center justify-center gap-1"
                          >
                            Mount Burette & Titrate
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                  {indicatorAdded && simStep !== 'ADD_INDICATOR' && (
                    <p className="text-xs text-rose-700 font-sans font-medium uppercase tracking-wider text-[10px]">✓ Indicator Added (Wine Red)</p>
                  )}
                </div>
              </div>

              {/* Step 4: Titrate */}
              <div id="timeline-step-titrate" className={`flex gap-3 items-start ${
                ['SELECT_SAMPLE', 'ADD_BUFFER', 'ADD_INDICATOR'].includes(simStep) ? 'opacity-30' : simStep !== 'TITRATE' ? 'opacity-60' : ''
              }`}>
                <div className={`w-6 h-6 rounded-none flex items-center justify-center shrink-0 text-xs font-sans font-bold ${
                  ['SELECT_SAMPLE', 'ADD_BUFFER', 'ADD_INDICATOR'].includes(simStep) ? 'bg-stone-100 text-stone-400' :
                  simStep !== 'TITRATE' ? 'bg-stone-200 text-stone-800' : 'bg-[#1A1A1A] text-white'
                }`}>
                  4
                </div>
                <div className="space-y-1 w-full">
                  <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A]">Titrate with 0.01M EDTA</h4>
                  {simStep === 'TITRATE' && (
                    <div className="pt-2 space-y-3">
                      <p className="text-xs font-serif text-stone-600 leading-relaxed">
                        Slowly dispense EDTA. Watch the flask closely. The stoichiometric endpoint occurs when EBT turns completely <span className="font-semibold text-blue-800">steel blue</span>.
                      </p>
                      
                      {/* Interactive dynamic readout */}
                      <div className="bg-[#1A1A1A] text-white p-4 border border-[#1A1A1A] font-mono text-center space-y-1 rounded-none">
                        <div className="text-[9px] text-stone-400 uppercase tracking-widest font-sans font-bold">EDTA Volume Dispensed</div>
                        <div className="text-3xl font-bold text-amber-400">{edtaVolume.toFixed(2)} <span className="text-xs text-stone-300">mL</span></div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          id="btn-flow-toggle"
                          onClick={() => setIsFlowing(!isFlowing)}
                          className={`py-2.5 rounded-none text-xs font-sans uppercase tracking-widest font-bold transition flex items-center justify-center gap-1.5 ${
                            isFlowing 
                              ? 'bg-amber-600 hover:bg-amber-700 text-white' 
                              : 'bg-stone-800 hover:bg-stone-900 text-white'
                          }`}
                        >
                          {isFlowing ? (
                            <>
                              <Pause className="w-3.5 h-3.5" /> Stop
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-white" /> Flow
                            </>
                          )}
                        </button>
                        <button
                          id="btn-single-drop"
                          onClick={handleSingleDrop}
                          disabled={isFlowing}
                          className="py-2.5 bg-white hover:bg-stone-50 disabled:opacity-40 text-[#1A1A1A] border border-[#1A1A1A] rounded-none text-xs font-sans uppercase tracking-widest font-bold transition flex items-center justify-center gap-1.5"
                        >
                          <Droplet className="w-3.5 h-3.5" />
                          +1 Drop
                        </button>
                      </div>

                      {/* Quick hints */}
                      {edtaVolume >= selectedSample.trueEndpointVolume && (
                        <div className="p-3 bg-blue-50 border border-blue-200 text-[11px] text-blue-900 space-y-1 rounded-none">
                          <p className="font-sans font-bold uppercase tracking-wider text-[10px] flex items-center gap-1">
                            <Info className="w-3.5 h-3.5 shrink-0 text-blue-700" />
                            Endpoint Reached!
                          </p>
                          <p className="leading-snug font-serif italic text-stone-600">The liquid has fully turned steel blue. Click "Complete Run" to verify calculations.</p>
                        </div>
                      )}

                      <button
                        id="btn-complete-run"
                        onClick={handleNextStep}
                        className="w-full py-2.5 bg-[#1A1A1A] hover:bg-stone-800 text-white rounded-none text-xs font-sans uppercase tracking-widest font-bold transition flex items-center justify-center gap-1 mt-1"
                      >
                        Complete Run & Log Data
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  {simStep === 'COMPLETED' && (
                    <div className="pt-2">
                      <div className="flex items-center gap-1.5 text-xs font-sans uppercase tracking-wider text-blue-900 bg-blue-50 border border-blue-200 p-3">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-blue-700" />
                        Completed at {edtaVolume.toFixed(2)} mL EDTA
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Quick instructions / safety message */}
          <div className="mt-8 border-t border-stone-200 pt-4 hidden lg:block">
            <div className="flex gap-2.5 bg-[#FDFCF8] p-4 border border-stone-300">
              <HelpCircle className="w-5 h-5 text-[#1A1A1A] shrink-0 mt-0.5" />
              <div>
                <h5 className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#1A1A1A]">Lab Tip: Titrating accurately</h5>
                <p className="text-[11px] font-serif text-stone-600 leading-relaxed mt-1">
                  Near the endpoint (when wine-red begins turning purplish), slow down. Switch to <strong>"Add 1 Drop"</strong> mode to measure the stoichiometric equivalence point with maximum precision.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Center column: Visual glassware simulation desk */}
        <div className="lg:col-span-4 p-8 flex flex-col items-center justify-center bg-[#FDFCF8] min-h-[520px] relative">
          <div className="absolute top-4 left-4 flex flex-col gap-1">
            <span className="text-[9px] font-sans font-bold text-stone-400 uppercase tracking-widest">Lab Station Status</span>
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isFlowing ? 'bg-amber-500 animate-ping' : 'bg-stone-800'}`}></span>
              <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#1A1A1A]">
                {simStep === 'SELECT_SAMPLE' && 'Sample Idle'}
                {simStep === 'ADD_BUFFER' && 'Preparing Buffer'}
                {simStep === 'ADD_INDICATOR' && 'Mixing Dye'}
                {simStep === 'TITRATE' && 'Active Titration'}
                {simStep === 'COMPLETED' && 'Analysis Stage'}
              </span>
            </div>
          </div>

          <div className="w-full max-w-[240px] flex flex-col items-center relative select-none">
            {/* The Stand Backbone */}
            <div className="absolute left-[35%] top-[10%] bottom-0 w-2.5 bg-slate-300 rounded shadow-inner -z-10"></div>
            {/* The Base support */}
            <div className="absolute left-1/4 bottom-0 w-1/2 h-4 bg-slate-400 rounded-md shadow -z-10 border-b-2 border-slate-500"></div>

            {/* Burette Holder / Clamps */}
            <div className="absolute left-[28%] top-[25%] w-[45px] h-3 bg-slate-600 rounded shadow z-10 flex items-center justify-between px-1">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
            </div>
            <div className="absolute left-[28%] top-[60%] w-[45px] h-3 bg-slate-600 rounded shadow z-10 flex items-center justify-between px-1">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
            </div>

            {/* 1. Burette Assembly */}
            <div className="w-10 h-[280px] bg-slate-100/40 rounded-full border-x-2 border-t-2 border-slate-300/80 relative flex flex-col items-center shadow-inner overflow-hidden">
              {/* Burette measurements (tick lines) */}
              <div className="absolute inset-y-4 right-1.5 flex flex-col justify-between text-[7px] font-mono text-slate-500 font-bold h-[220px]">
                {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50].map((num) => (
                  <div key={num} className="flex items-center gap-1 select-none">
                    <span>— {num} mL</span>
                  </div>
                ))}
              </div>

              {/* EDTA Liquid Level column inside burette */}
              {/* Standard burette holds 50mL. As EDTA added goes up, liquid level goes down. */}
              <div 
                className="w-full bg-cyan-100/70 border-b-[3px] border-cyan-300 absolute top-0 transition-all duration-300 shadow-inner"
                style={{ height: `${Math.max(10, 240 - (edtaVolume * 4.4))}px` }}
              >
                {/* Meniscus curvature curve */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-cyan-200 rounded-b-md opacity-80"></div>
              </div>

              {/* Overlay Glass Gleam */}
              <div className="absolute left-1 top-0 bottom-0 w-1.5 bg-white/40 rounded-full"></div>
            </div>

            {/* Stopcock valve assembly */}
            <div className="w-8 h-12 relative flex flex-col items-center">
              {/* Burette tip tapering */}
              <div className="w-3 h-4 bg-slate-300/80 border-x border-slate-400"></div>
              
              {/* The Valve Knob */}
              <div className="w-8 h-3 bg-slate-800 rounded relative z-20 flex items-center justify-center cursor-pointer">
                {/* Rotating handle indicator */}
                <motion.div 
                  className="w-2.5 h-6 bg-amber-500 rounded border border-amber-600 shadow-sm"
                  animate={{ rotate: isFlowing ? 90 : 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                />
              </div>

              {/* Tiny nozzle tip */}
              <div className="w-1.5 h-6 bg-slate-300/80 border-x border-slate-400 relative">
                {/* Dropping element */}
                <AnimatePresence>
                  {dripActive && (
                    <span className="absolute left-1/2 -translate-x-1/2 bottom-0 w-1.5 h-2 bg-cyan-400 rounded-full animate-drip"></span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Gap space where drops fall */}
            <div className="h-[60px] w-full relative"></div>

            {/* 2. Conical Flask (Erlenmeyer Flask) Assembly */}
            <div className="w-28 h-28 relative flex flex-col items-center">
              {/* Flask Neck */}
              <div className="w-8 h-8 bg-slate-200/40 border-x-2 border-t-2 border-slate-300/80 relative rounded-t-sm z-10">
                <div className="absolute left-0 right-0 bottom-0 h-0.5 bg-slate-300/50"></div>
              </div>
              
              {/* Flask Body */}
              <div 
                className="w-24 h-20 -mt-1 bg-slate-200/30 border-2 border-slate-300/80 rounded-b-3xl relative overflow-hidden flex flex-col justify-end shadow-md"
                style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)' }}
              >
                {/* Liquid Level representation inside flask */}
                {/* Liquid expands as EDTA added (e.g. from 40% height to 55% height) */}
                <motion.div 
                  className="w-full relative transition-all duration-300"
                  style={{ 
                    height: `${35 + (edtaVolume * 0.4)}%`, 
                    backgroundColor: getFlaskColor() 
                  }}
                  animate={isSwirling ? {
                    skewX: [0, -2, 2, -2, 0],
                    y: [0, -1, 1, -1, 0]
                  } : {}}
                  transition={{
                    repeat: Infinity,
                    duration: 0.6,
                    ease: "easeInOut"
                  }}
                >
                  {/* Vortex line / bubbles when stirring */}
                  {isSwirling && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-40">
                      <div className="w-6 h-6 border-b border-white rounded-full animate-spin"></div>
                    </div>
                  )}

                  {/* Tiny bubbles rising up */}
                  {isSwirling && [1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-white/60 rounded-full animate-bubble"
                      style={{
                        left: `${20 + i * 20}%`,
                        bottom: '2px',
                        animationDelay: `${i * 0.4}s`,
                        '--bubble-x': `${(i % 2 === 0 ? 6 : -6)}px`
                      } as React.CSSProperties}
                    />
                  ))}
                </motion.div>

                {/* Glass reflection highlight */}
                <div className="absolute top-0 bottom-0 left-2 w-1 bg-white/20 blur-[0.5px]"></div>
              </div>

              {/* Magnetic stir plate visual indicator under flask */}
              <div className="w-24 h-2 bg-slate-500 rounded-sm shadow border-b border-slate-600"></div>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Math Calculations & Verification */}
        <div id="calculator-section" className="lg:col-span-4 p-6 flex flex-col justify-between bg-[#FDFCF8]">
          <div>
            <h3 className="font-sans font-bold text-[#1A1A1A] text-xs tracking-widest uppercase mb-4 flex items-center gap-1.5">
              <FileSpreadsheet className="w-4 h-4 text-stone-700" />
              Experiment Lab Sheet
            </h3>

            {simStep !== 'COMPLETED' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-4 bg-stone-50 border border-dashed border-stone-300">
                <Beaker className="w-8 h-8 text-stone-400" />
                <p className="text-xs font-serif italic text-stone-600 leading-relaxed max-w-[200px]">
                  React the divalent metal ions in the sample with EDTA. Once the end-point turns steel blue, your analysis ledger will unlock.
                </p>
                <div className="text-[10px] font-sans font-bold tracking-widest uppercase bg-[#1A1A1A] text-white px-2 py-1">
                  Status: {simStep.replace('_', ' ')}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {/* The titration values */}
                <div className="space-y-2 border border-stone-300 p-1 bg-white">
                  <div className="border border-stone-200 p-2.5 flex justify-between items-center text-xs font-sans">
                    <span className="text-stone-500 uppercase tracking-wider text-[10px]">Water Source:</span>
                    <span className="font-bold text-[#1A1A1A]">{selectedSample.name}</span>
                  </div>

                  <div className="border border-stone-200 p-2.5 flex justify-between items-center text-xs font-sans">
                    <span className="text-stone-500 uppercase tracking-wider text-[10px]">Sample Volume (V<sub>s</sub>):</span>
                    <span className="font-mono font-bold text-[#1A1A1A]">50.00 mL</span>
                  </div>

                  <div className="border border-stone-200 p-2.5 flex justify-between items-center text-xs font-sans">
                    <span className="text-stone-500 uppercase tracking-wider text-[10px]">EDTA Molarity (M):</span>
                    <span className="font-mono font-bold text-[#1A1A1A]">0.01 M</span>
                  </div>

                  <div className="border border-stone-200 p-2.5 flex justify-between items-center text-xs font-sans">
                    <span className="text-stone-500 uppercase tracking-wider text-[10px]">EDTA Volume Used (V<sub>e</sub>):</span>
                    <span className="font-mono font-bold text-[#1A1A1A] bg-stone-100 px-2 py-0.5 border border-stone-200">
                      {edtaVolume.toFixed(2)} mL
                    </span>
                  </div>
                </div>

                {/* Hardness calculation box */}
                <div className="border-2 border-[#1A1A1A] p-4 bg-stone-50">
                  <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A] mb-3">CaCO₃ Hardness Calculation</h4>
                  
                  <div className="font-mono bg-white p-3 border border-stone-300 text-stone-700 text-center text-xs space-y-1 mb-3">
                    <p className="font-sans font-bold text-[9px] text-stone-400 tracking-widest uppercase">EQUIVALENCE FORMULA</p>
                    <p className="text-[#1A1A1A] font-bold text-[11px] leading-snug">Hardness = (V<sub>e</sub> × M × 100,090) / V<sub>s</sub></p>
                    <p className="text-[10px] font-serif italic text-stone-500 mt-1.5">
                      Since M = 0.01 and V<sub>s</sub> = 50.0, simply multiply EDTA Volume by <strong className="font-sans text-[#1A1A1A]">20.018</strong>.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-sans font-bold uppercase tracking-widest text-stone-500">
                      Calculated Hardness (ppm)
                    </label>
                    <div className="flex gap-2">
                      <input 
                        id="input-ppm-calculation"
                        type="number"
                        placeholder="e.g. 240.2"
                        value={userPpmInput}
                        onChange={(e) => setUserPpmInput(e.target.value)}
                        className="flex-1 bg-white border border-[#1A1A1A] rounded-none px-3 py-2 text-xs font-mono focus:outline-none"
                      />
                      <button
                        id="btn-verify-math"
                        onClick={handleVerifyCalculation}
                        disabled={!userPpmInput}
                        className="bg-[#1A1A1A] hover:bg-stone-800 disabled:opacity-50 text-white px-4 py-2 rounded-none text-xs font-sans uppercase tracking-widest font-bold transition shrink-0"
                      >
                        Verify
                      </button>
                    </div>
                  </div>
                </div>

                {/* Feedback of calculations */}
                {hasCheckedAnswer && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 border text-xs space-y-2 rounded-none ${
                      isAnswerCorrect 
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900' 
                        : 'bg-rose-50 border-rose-300 text-rose-900'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-sans font-bold uppercase tracking-wider text-[10px]">
                      {isAnswerCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                          Stoichiometry Confirmed
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-rose-700" />
                          Calculation Discrepancy
                        </>
                      )}
                    </div>
                    <p className="leading-relaxed font-serif italic">
                      {isAnswerCorrect 
                        ? `Excellent work. Your value matches stoichiometric guidelines. Please record these results inside your notebook.`
                        : `The reported value of ${userPpmInput} ppm deviates from expected parameters. The computed CaCO₃ concentration is approximately ${(edtaVolume * 20.018).toFixed(1)} ppm.`
                      }
                    </p>
                    {!isAnswerCorrect && (
                      <button
                        id="btn-toggle-hint"
                        onClick={() => setShowCalculationHint(!showCalculationHint)}
                        className="text-[10px] font-sans uppercase tracking-widest text-stone-600 underline font-semibold flex items-center gap-0.5"
                      >
                        {showCalculationHint ? 'Hide calculations' : 'Show step-by-step math'}
                      </button>
                    )}

                    {showCalculationHint && (
                      <div className="mt-2 p-3 bg-white border border-stone-200 text-[10px] font-mono text-stone-700 space-y-1">
                        <p>1. Mass CaCO₃ per mL of 0.01M EDTA = 1.0009 mg</p>
                        <p>2. Total mg CaCO₃ = {edtaVolume} mL × 1.0009 = {(edtaVolume * 1.0009).toFixed(3)} mg</p>
                        <p>3. Hardness = {(edtaVolume * 1.0009).toFixed(3)} mg / 0.050 L = <span className="font-bold underline">{(edtaVolume * 20.018).toFixed(1)} ppm</span></p>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Notebook persistence */}
                <button
                  id="btn-save-run-notebook"
                  onClick={handleSaveToNotebook}
                  disabled={isSavedToNotebook}
                  className={`w-full py-2.5 text-xs font-sans uppercase tracking-widest font-bold transition flex items-center justify-center gap-1.5 ${
                    isSavedToNotebook 
                      ? 'bg-stone-200 text-stone-500 border border-stone-300 cursor-not-allowed' 
                      : 'bg-emerald-800 hover:bg-emerald-900 text-white'
                  }`}
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  {isSavedToNotebook ? 'Logged in Ledger' : 'Record in Lab Notebook'}
                </button>
              </div>
            )}
          </div>

          {/* Quick reset/redo for active completed run */}
          {simStep === 'COMPLETED' && (
            <div className="mt-6 border-t border-stone-200 pt-4">
              <button
                id="btn-try-another-sample"
                onClick={handleReset}
                className="w-full py-2.5 bg-stone-100 hover:bg-stone-200 text-[#1A1A1A] border border-stone-300 text-xs font-sans uppercase tracking-widest font-bold transition"
              >
                Analyse Another Water Sample
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
