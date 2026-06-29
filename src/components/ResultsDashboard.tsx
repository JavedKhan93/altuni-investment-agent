import { AgentOutput } from '@/lib/types';
import { ArrowDownRight, ArrowUpRight, ShieldAlert, Newspaper, TrendingUp, DollarSign, Activity, ArrowLeft, Building2 } from 'lucide-react';
import StockChart from './StockChart';
import { useState } from 'react';

interface ResultsDashboardProps {
  data: AgentOutput;
  onReset: () => void;
}

export default function ResultsDashboard({ data, onReset }: ResultsDashboardProps) {
  const isInvest = data.decision === 'INVEST';
  const [logoError, setLogoError] = useState(false);
  
  // Clean company name to approximate domain (e.g., "Apple Inc." -> "apple.com")
  const domain = data.companyName.replace(/inc\.|inc|corp\.|corp|corporation|ltd\.|ltd|llc/gi, '').trim().replace(/\s+/g, '').toLowerCase() + '.com';
  const logoUrl = `https://logo.clearbit.com/${domain}`;
  
  const bentoCardStyle = "rounded-3xl p-8 bg-white/70 backdrop-blur-md border border-black/[0.06] shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-500 ease-out overflow-hidden relative opacity-0 animate-fade-in-up";

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      
      {/* Top Header Controls */}
      <div className="flex items-center justify-between mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0s' }}>
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 shadow-sm hover:shadow-md hover:bg-slate-50 hover:text-emerald-700 transition-all px-4 py-2 rounded-full"
        >
          <ArrowLeft className="w-4 h-4" />
          New Research
        </button>
      </div>

      <div className="flex items-center justify-between mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center overflow-hidden shrink-0">
            {!logoError ? (
              <img 
                src={logoUrl} 
                alt={`${data.companyName} logo`} 
                className="w-full h-full object-contain p-2" 
                onError={() => setLogoError(true)} 
              />
            ) : (
              <div className="w-full h-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-2xl font-bold font-serif">
                {data.ticker.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight flex items-center gap-4">
              {data.companyName}
              <span className="text-xl px-3 py-1 bg-white border border-slate-200 shadow-sm rounded-md font-mono text-slate-600">
                {data.ticker}
              </span>
            </h1>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: The Verdict */}
        <div className={`md:col-span-3 lg:col-span-1 ${bentoCardStyle} ${isInvest ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`} style={{ animationDelay: '0.2s' }}>
          <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[80px] pointer-events-none ${isInvest ? 'bg-emerald-400/30' : 'bg-rose-400/30'}`} />
          
          <h3 className="text-slate-500 font-mono text-sm tracking-widest mb-2 uppercase relative z-10 font-semibold">System Verdict</h3>
          <div className="flex items-baseline gap-4 mb-8 relative z-10">
            <span className={`text-6xl font-black tracking-tighter ${isInvest ? 'text-emerald-700' : 'text-rose-700'}`}>
              {data.decision}
            </span>
          </div>

          <div className="space-y-2 relative z-10">
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-slate-600">Confidence Score</span>
              <span className="text-slate-900">{data.confidenceScore}%</span>
            </div>
            <div className="h-2 w-full bg-black/5 rounded-full overflow-hidden border border-black/5">
              <div 
                className={`h-full rounded-full ${isInvest ? 'bg-emerald-500' : 'bg-rose-500'}`}
                style={{ width: `${data.confidenceScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Card 2: Market Fundamentals & Chart */}
        <div className={`md:col-span-2 lg:col-span-2 ${bentoCardStyle}`} style={{ animationDelay: '0.3s' }}>
          <h3 className="text-slate-500 font-mono text-sm tracking-widest mb-6 uppercase flex items-center gap-2 font-semibold">
            <Activity className="w-4 h-4" /> Market Fundamentals
          </h3>
          
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 grid grid-cols-2 gap-x-6 gap-y-4">
              <MetricBox label="Current Price" value={`$${data.financialMetrics.currentPrice}`} icon={<DollarSign className="w-4 h-4" />} />
              <MetricBox label="Target Price" value={`$${data.financialMetrics.targetPrice}`} icon={<TrendingUp className="w-4 h-4" />} />
              <MetricBox label="Open" value={`$${data.financialMetrics.open}`} />
              <MetricBox label="High" value={`$${data.financialMetrics.high}`} />
              <MetricBox label="Low" value={`$${data.financialMetrics.low}`} />
              <MetricBox label="Market Cap" value={data.financialMetrics.marketCap} />
              <MetricBox label="P/E Ratio" value={data.financialMetrics.peRatio.toString()} />
              <MetricBox label="Div Yield" value={`${data.financialMetrics.dividendYield}%`} />
              <MetricBox label="52W High" value={`$${data.financialMetrics.fiftyTwoWeekHigh}`} />
              <MetricBox label="52W Low" value={`$${data.financialMetrics.fiftyTwoWeekLow}`} />
            </div>
            
            <div className="w-full lg:w-[350px] flex flex-col justify-between">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between mb-4">
                <span className="text-slate-600 font-medium">Revenue Growth (YoY)</span>
                <div className={`flex items-center gap-1 font-bold text-lg ${data.financialMetrics.revenueGrowth >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {data.financialMetrics.revenueGrowth >= 0 ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                  {Math.abs(data.financialMetrics.revenueGrowth)}%
                </div>
              </div>
              <div className="flex-1 min-h-[120px] bg-slate-50/50 rounded-2xl border border-slate-100 p-4">
                 <StockChart data={data.financialMetrics.historicalPrices} isInvest={isInvest} />
              </div>
            </div>
          </div>
        </div>

        {/* Card 5: Executive Summary (Full Width) */}
        <div className={`md:col-span-3 ${bentoCardStyle} !bg-gradient-to-br !from-white !to-slate-50/50 group`} style={{ animationDelay: '0.4s' }}>
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-100/30 to-cyan-100/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          <h3 className="text-slate-500 font-mono text-sm tracking-widest mb-6 uppercase relative z-10 font-semibold">Executive Summary</h3>
          <p className="text-xl md:text-2xl font-serif text-slate-800 leading-relaxed max-w-5xl border-l-4 border-emerald-500/30 pl-6 py-2 relative z-10">
            "{data.finalReasoning}"
          </p>
        </div>

        {/* New Card: Company Profile */}
        <div className={`md:col-span-3 ${bentoCardStyle}`} style={{ animationDelay: '0.5s' }}>
           <h3 className="text-slate-500 font-mono text-sm tracking-widest mb-6 uppercase flex items-center gap-2 font-semibold">
            <Building2 className="w-4 h-4" /> Company Profile
          </h3>
          <p className="text-slate-700 leading-relaxed text-lg max-w-4xl">
            {data.companyProfile}
          </p>
        </div>

        {/* Card 3: Market Sentiment */}
        <div className={`md:col-span-1 lg:col-span-1 ${bentoCardStyle}`} style={{ animationDelay: '0.6s' }}>
           <h3 className="text-slate-500 font-mono text-sm tracking-widest mb-6 uppercase flex items-center gap-2 font-semibold">
            <Newspaper className="w-4 h-4" /> Deep Web Sentiment
          </h3>
          <p className="text-slate-700 leading-relaxed text-sm">
            {data.sentimentSummary}
          </p>
        </div>

        {/* New Card: Key News Headlines */}
        <div className={`md:col-span-1 lg:col-span-1 ${bentoCardStyle}`} style={{ animationDelay: '0.7s' }}>
           <h3 className="text-slate-500 font-mono text-sm tracking-widest mb-6 uppercase flex items-center gap-2 font-semibold">
            <Newspaper className="w-4 h-4" /> Recent Market News
          </h3>
          <ul className="space-y-4">
            {data.keyNewsHeadlines?.map((headline, idx) => (
              <li key={idx} className="flex items-start gap-3 text-slate-800 text-sm leading-relaxed font-medium">
                <span className="text-emerald-500 font-bold mt-0.5 shrink-0">→</span>
                {headline}
              </li>
            ))}
          </ul>
        </div>

        {/* Card 4: Risk Factors */}
        <div className={`md:col-span-1 lg:col-span-1 ${bentoCardStyle}`} style={{ animationDelay: '0.8s' }}>
           <h3 className="text-rose-600 font-mono text-sm tracking-widest mb-6 uppercase flex items-center gap-2 font-semibold">
            <ShieldAlert className="w-4 h-4" /> Risk Assessment
          </h3>
          <ul className="space-y-4">
            {data.riskFactors.map((risk, idx) => (
              <li key={idx} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                {risk}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}

function MetricBox({ label, value, icon }: { label: string, value: string, icon?: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
        {icon}
        {label}
      </div>
      <div className="text-xl font-bold text-slate-900 tracking-tight">
        {value}
      </div>
    </div>
  );
}
