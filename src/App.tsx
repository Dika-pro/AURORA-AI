import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layout, Zap, BrainCircuit } from 'lucide-react';
import { ProjectStrategist } from './components/ProjectStrategist';
import { VibeFilter } from './components/VibeFilter';

function App() {
  const [energy, setEnergy] = useState('Medium');
  const [context, setContext] = useState('General');

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-50 selection:bg-sky-500/30 pb-20">
      {/* Aurora Background Effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-sky-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute top-[20%] -right-[10%] w-[35%] h-[35%] bg-purple-500/10 blur-[120px] rounded-full animate-pulse delay-700" />
        <div className="absolute -bottom-[10%] left-[20%] w-[45%] h-[45%] bg-indigo-500/10 blur-[120px] rounded-full animate-pulse delay-1000" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-6 py-4 border-b border-white/5 bg-slate-900/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-sky-400 to-indigo-500 rounded-lg shadow-lg shadow-sky-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight aurora-text">Aurora AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-sky-400 transition-colors">Daily Flow</a>
            <a href="#strategist" className="hover:text-sky-400 transition-colors">Projects</a>
            <a href="#" className="hover:text-sky-400 transition-colors">Insights</a>
          </div>
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm font-medium transition-all">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold mb-6">
            <Zap className="w-3 h-3" />
            Next-Gen Productivity Partner
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            Plan with <span className="aurora-text">Purpose.</span><br />
            Execute with <span className="aurora-text">Flow.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-12 leading-relaxed">
            Aurora AI turns your vague project concepts into actionable blueprints, 
            then re-shuffles your daily tasks based on your energy levels.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#strategist" className="group relative px-8 py-4 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-2xl transition-all shadow-xl shadow-sky-500/25 flex items-center gap-2 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
              Start Your First Project
              <BrainCircuit className="w-5 h-5" />
            </a>
            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl transition-all">
              Watch Demo
            </button>
          </div>
        </motion.div>

        {/* Vibe Filter - New Global Filter */}
        <div className="mt-20">
          <VibeFilter 
            energy={energy} 
            setEnergy={setEnergy} 
            context={context} 
            setContext={setContext} 
          />
        </div>

        {/* Project Strategist Section */}
        <div id="strategist" className="mt-12 scroll-mt-24">
          <ProjectStrategist activeEnergy={energy} />
        </div>

        {/* Feature Preview Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="glass-card p-8 rounded-3xl text-left hover:border-sky-500/30 transition-all group"
          >
            <div className="w-12 h-12 bg-sky-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <BrainCircuit className="w-6 h-6 text-sky-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Project Strategist</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Transform concepts into step-by-step blueprints. AI breaks down complex goals into atomic, manageable tasks.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="glass-card p-8 rounded-3xl text-left hover:border-purple-500/30 transition-all group"
          >
            <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Layout className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Contextual Flow</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Feeling low energy? Aurora automatically surfaces your "Quick Wins." High energy? It's time for "Deep Work."
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="glass-card p-8 rounded-3xl text-left hover:border-indigo-500/30 transition-all group"
          >
            <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">AI Daily Coach</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Get personalized morning briefings and evening reflections to stay consistent and celebrate your progress.
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

export default App;
