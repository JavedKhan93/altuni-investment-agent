'use client';

import { useState } from 'react';
import ResearchForm from '@/components/ResearchForm';
import LoadingState from '@/components/LoadingState';
import ResultsDashboard from '@/components/ResultsDashboard';
import { AgentOutput } from '@/lib/types';
import Link from 'next/link';

export default function Home() {
  const [appState, setAppState] = useState<'IDLE' | 'LOADING' | 'RESULTS' | 'ERROR'>('IDLE');
  const [results, setResults] = useState<AgentOutput | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleSearch = async (companyName: string) => {
    setAppState('LOADING');
    
    try {
      const response = await fetch('/api/research', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ companyName }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to generate research');
      }

      const data: AgentOutput = await response.json();
      setResults(data);
      setAppState('RESULTS');
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'An error occurred during AI execution.');
      setAppState('ERROR');
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-slate-900 selection:bg-emerald-500/30 relative overflow-x-hidden font-sans transition-colors duration-500">
      
      {/* Ambient background glow - top center radial mask */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-gradient-to-b from-emerald-100/60 via-cyan-50/30 to-transparent rounded-full blur-[100px] pointer-events-none mix-blend-multiply opacity-70" />
      
      {/* Subtle grid overlay for data-dense feel */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Top Navbar */}
      <nav className="relative z-50 w-full border-b border-black/[0.04] bg-white/40 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-bold font-serif shadow-sm">A</div>
            <span className="font-bold text-slate-900 tracking-tight text-lg">Altuni <span className="font-light text-slate-500">Intelligence</span></span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm font-semibold text-slate-600 bg-slate-50/50 p-1 rounded-full border border-slate-100">
            <Link href="/login" className="px-4 py-1.5 rounded-full hover:bg-white hover:shadow-sm hover:text-emerald-700 transition-all">Platform</Link>
            <Link href="/login" className="px-4 py-1.5 rounded-full hover:bg-white hover:shadow-sm hover:text-emerald-700 transition-all">Methodology</Link>
            <Link href="/login" className="px-4 py-1.5 rounded-full hover:bg-white hover:shadow-sm hover:text-emerald-700 transition-all">Research</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-bold text-slate-600 hover:text-emerald-700 transition-colors px-3 py-2">Log in</Link>
            <Link href="/login" className="text-sm font-bold bg-slate-900 text-white px-5 py-2.5 rounded-full hover:bg-emerald-600 transition-colors shadow-sm hover:shadow-md">Get Started</Link>
          </div>
        </div>
      </nav>

      <div className="relative z-10 container mx-auto px-4 min-h-[calc(100vh-4rem)] flex flex-col pb-12">
        {appState === 'IDLE' && (
          <div className="flex flex-col items-center justify-center pt-24 pb-32 w-full max-w-4xl mx-auto text-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-8 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Altuni v2.0 Live
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Secure Your Future with <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600">Algorithmic Precision</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
              Harness the power of institutional-grade AI to analyze market fundamentals, deeply scan web sentiment, and generate actionable intelligence in seconds.
            </p>
            
            <div className="w-full max-w-2xl mx-auto shadow-2xl shadow-emerald-900/5 rounded-2xl bg-white/40 p-2 backdrop-blur-xl border border-white/50">
              <ResearchForm onSubmit={handleSearch} />
            </div>

            <div className="mt-32 w-full opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">Trusted by Data-Driven Investors</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="p-6 rounded-2xl bg-white/50 border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-2">Deep Web Sentiment</h3>
                  <p className="text-slate-500 text-sm">Instantly parse thousands of articles and financial blogs to gauge true market emotion.</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/50 border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-2">Fundamental Analysis</h3>
                  <p className="text-slate-500 text-sm">Real-time charting, P/E valuations, and key technical indicators aggregated automatically.</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/50 border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-2">LLM Decision Engine</h3>
                  <p className="text-slate-500 text-sm">Our proprietary prompt chain structures complex data into simple INVEST or PASS directives.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="pt-12 md:pt-24 flex-1">
          {appState === 'LOADING' && <LoadingState />}
          {appState === 'ERROR' && (
            <div className="text-center text-rose-700 max-w-lg mx-auto animate-fade-in mt-12 bg-white/70 backdrop-blur-md p-8 rounded-2xl border border-rose-200 shadow-sm">
              <h2 className="text-2xl font-bold mb-4 tracking-tight">Research Execution Failed</h2>
              <p className="text-rose-800 font-mono text-sm leading-relaxed">{errorMsg}</p>
              <p className="text-slate-500 text-xs mt-4">Tip: Ensure you have populated .env.local with valid OPENAI_API_KEY and TAVILY_API_KEY.</p>
              <button onClick={() => setAppState('IDLE')} className="mt-8 px-6 py-2.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-all duration-300 text-rose-700 font-semibold tracking-wide">
                Initialize New Query
              </button>
            </div>
          )}
          {appState === 'RESULTS' && results && <ResultsDashboard data={results} onReset={() => setAppState('IDLE')} />}
        </div>
      </div>
    </main>
  );
}
