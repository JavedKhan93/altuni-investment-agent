import { Search } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface ResearchFormProps {
  onSubmit: (companyName: string) => void;
}

export default function ResearchForm({ onSubmit }: ResearchFormProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSubmit(query.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-sm mb-4">
          Altuni Intelligence
        </h1>
        <p className="text-slate-400 text-lg">
          Advanced algorithmic investment research.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative w-full group">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-100 to-cyan-100 rounded-2xl blur opacity-0 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex items-center bg-white/70 backdrop-blur-md border border-black/[0.06] rounded-2xl overflow-hidden focus-within:ring-4 focus-within:ring-emerald-500/20 focus-within:border-emerald-500/30 transition-all shadow-sm hover:shadow-md">
          <div className="pl-6 text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter company name or ticker..."
            className="w-full bg-transparent border-none text-slate-900 text-xl px-6 py-6 focus:outline-none placeholder:text-slate-400"
            autoFocus
          />
          <div className="pr-6 flex items-center">
            <kbd className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded bg-slate-50 border border-slate-200 text-xs font-mono text-slate-500 shadow-sm">
              <span className="text-[10px]">↵</span> ENTER
            </kbd>
          </div>
        </div>
      </form>
    </div>
  );
}
