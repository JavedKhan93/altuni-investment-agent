import { useEffect, useState } from 'react';
import { CheckCircle2, Terminal } from 'lucide-react';

const steps = [
  "Initializing neural pathways...",
  "Fetching real-time market data from Yahoo Finance...",
  "Running deep web sentiment analysis via Tavily...",
  "Evaluating P/E ratio and growth vectors...",
  "Synthesizing risk factors...",
  "Generating final CIO verdict..."
];

export default function LoadingState() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 600); // Progress every 600ms (3.5s total approx)
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
      <div className="w-full bg-white/70 backdrop-blur-md border border-black/[0.06] rounded-2xl p-8 shadow-sm relative overflow-hidden">
        
        {/* Scanning effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent h-full w-full opacity-50 pointer-events-none animate-scan" />

        <div className="flex items-center gap-3 mb-6 border-b border-slate-200 pb-4 relative z-10">
          <Terminal className="w-5 h-5 text-emerald-600" />
          <h2 className="text-lg font-mono text-slate-800 tracking-wider font-semibold">SYSTEM EXECUTION LOG</h2>
        </div>

        <div className="space-y-4 font-mono text-sm relative z-10">
          {steps.map((step, idx) => (
            <div key={idx} className={`flex items-start gap-3 transition-opacity duration-300 ${idx > activeStep ? 'opacity-0' : 'opacity-100'}`}>
              {idx < activeStep ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              ) : idx === activeStep ? (
                <div className="w-5 h-5 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin shrink-0 mt-0.5" />
              ) : (
                <div className="w-5 h-5 shrink-0" />
              )}
              
              <span className={`${idx < activeStep ? 'text-slate-400' : 'text-emerald-700 font-medium'} tracking-tight`}>
                {step}
              </span>
            </div>
          ))}
        </div>

        {/* Custom Progress Bar */}
        <div className="mt-8 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden relative z-10">
          <div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 animate-progress rounded-full" />
        </div>
      </div>
    </div>
  );
}
