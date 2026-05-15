import { motion } from 'framer-motion';
import { Zap, Coffee, Battery, Brain, Home, Laptop, Globe } from 'lucide-react';

interface VibeFilterProps {
  energy: string;
  setEnergy: (val: string) => void;
  context: string;
  setContext: (val: string) => void;
}

const energyLevels = [
  { label: 'Low', icon: Coffee, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  { label: 'Medium', icon: Battery, color: 'text-sky-400', bg: 'bg-sky-500/10', border: 'border-sky-500/20' },
  { label: 'High', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
];

const contexts = [
  { id: 'Home', icon: Home },
  { id: 'Digital', icon: Laptop },
  { id: 'General', icon: Globe },
];

export const VibeFilter = ({ energy, setEnergy, context, setContext }: VibeFilterProps) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 mb-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 border-white/5 shadow-2xl"
      >
        {/* Energy Selector */}
        <div className="flex-1 w-full">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 block">Current Energy</label>
          <div className="flex p-1.5 bg-white/5 rounded-2xl gap-1">
            {energyLevels.map((level) => {
              const Icon = level.icon;
              const isActive = energy === level.label;
              return (
                <button
                  key={level.label}
                  onClick={() => setEnergy(level.label)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-bold text-sm ${
                    isActive 
                      ? `${level.bg} ${level.color} shadow-lg ring-1 ${level.border}` 
                      : 'text-slate-400 hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'animate-pulse' : ''}`} />
                  {level.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden md:block w-px h-12 bg-white/10" />

        {/* Context Selector */}
        <div className="w-full md:w-auto">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 block">Context</label>
          <div className="flex gap-3">
            {contexts.map((ctx) => {
              const Icon = ctx.icon;
              const isActive = context === ctx.id;
              return (
                <button
                  key={ctx.id}
                  onClick={() => setContext(ctx.id)}
                  className={`w-14 h-14 flex items-center justify-center rounded-2xl transition-all border ${
                    isActive 
                      ? 'bg-sky-500/20 border-sky-500/50 text-sky-400 shadow-lg shadow-sky-500/20' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/30'
                  }`}
                  title={ctx.id}
                >
                  <Icon className="w-6 h-6" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Status indicator */}
        <div className="w-full md:w-48 p-4 bg-gradient-to-br from-white/5 to-transparent rounded-2xl border border-white/5">
          <div className="flex items-center gap-2 mb-1">
            <Brain className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-bold text-slate-300 uppercase">AI Suggestion</span>
          </div>
          <p className="text-[10px] text-slate-500 leading-tight">
            Surfacing tasks that fit <span className="text-sky-400 font-bold">{energy}</span> energy in <span className="text-purple-400 font-bold">{context}</span>.
          </p>
        </div>
      </motion.div>
    </div>
  );
};
