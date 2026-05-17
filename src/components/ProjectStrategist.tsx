import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Calendar, Zap, CheckCircle2, Loader2 } from 'lucide-react';
import { generateRoadmap } from '../lib/gemini';

interface RoadmapTask {
  id: string;
  title: string;
  energy: string;
  context: string;
}

interface RoadmapWeek {
  week: number;
  focus: string;
  tasks: RoadmapTask[];
}

interface ProjectData {
  projectTitle: string;
  summary: string;
  roadmap: RoadmapWeek[];
}

export const ProjectStrategist = ({ activeEnergy }: { activeEnergy: string }) => {
  const [concept, setConcept] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [projectData, setProjectData] = useState<ProjectData | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!concept.trim()) return;

    setIsGenerating(true);
    try {
      const data = await generateRoadmap(concept);
      setProjectData(data);
    } catch (error: any) {
      console.error("Roadmap Generation Detail:", error);
      const errorMessage = error?.message || "Check your internet connection and API key.";
      alert(`Aurora encountered an error: ${errorMessage}\n\nPlease check the console (F12) for details.`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12">
      <AnimatePresence mode="wait">
        {!projectData && !isGenerating ? (
          <motion.div
            key="input"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="glass-card p-8 md:p-12 rounded-[2rem] border-sky-500/20 shadow-2xl shadow-sky-500/10"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-sky-500/20 rounded-2xl">
                <Sparkles className="w-6 h-6 text-sky-400" />
              </div>
              <h2 className="text-3xl font-bold">What are we building today?</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="relative">
              <textarea
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                placeholder="Describe your project concept... (e.g. A personal brand website for a minimalist architect)"
                className="w-full h-48 bg-white/5 border border-white/10 rounded-2xl p-6 text-lg focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 outline-none transition-all resize-none placeholder:text-slate-500"
              />
              <button
                type="submit"
                disabled={!concept.trim()}
                className="absolute bottom-4 right-4 px-6 py-3 bg-sky-500 hover:bg-sky-400 disabled:opacity-50 disabled:hover:bg-sky-500 text-white font-bold rounded-xl flex items-center gap-2 transition-all group"
              >
                Ignite Strategy
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        ) : isGenerating ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-sky-500 blur-3xl opacity-20 animate-pulse" />
              <Loader2 className="w-16 h-16 text-sky-400 animate-spin relative z-10" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Analyzing Vision...</h3>
            <p className="text-slate-400">Aurora is breaking down your concept into atomic steps.</p>
          </motion.div>
        ) : (
          <motion.div
            key="roadmap"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
              <div>
                <h2 className="text-4xl font-extrabold mb-2">{projectData?.projectTitle}</h2>
                <p className="text-slate-400 text-lg max-w-2xl">{projectData?.summary}</p>
              </div>
              <button 
                onClick={() => setProjectData(null)}
                className="text-sky-400 text-sm font-medium hover:underline"
              >
                Start New Concept
              </button>
            </div>

            <div className="grid gap-8">
              {projectData?.roadmap.map((week, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative pl-8 border-l-2 border-sky-500/30"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 bg-sky-500 rounded-full shadow-lg shadow-sky-500/50" />
                  
                  <div className="glass-card p-6 rounded-2xl">
                    <div className="flex items-center gap-2 text-sky-400 font-bold text-sm uppercase tracking-wider mb-2">
                      <Calendar className="w-4 h-4" />
                      Week {week.week} • {week.focus}
                    </div>
                    
                    <div className="grid gap-3">
                      {week.tasks.map((task) => {
                        const isMatch = task.energy === activeEnergy;
                        return (
                          <div 
                            key={task.id}
                            className={`flex items-center justify-between p-4 rounded-xl transition-all group border ${
                              isMatch 
                                ? 'bg-sky-500/10 border-sky-500/50 shadow-lg shadow-sky-500/10' 
                                : 'bg-white/5 border-white/5 opacity-60 hover:opacity-100'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <CheckCircle2 className={`w-5 h-5 transition-colors ${isMatch ? 'text-sky-400' : 'text-slate-600 group-hover:text-slate-400'}`} />
                              <span className={`font-medium ${isMatch ? 'text-white' : 'text-slate-300'}`}>{task.title}</span>
                            </div>
                            <div className="flex gap-2">
                              <span className={`px-2 py-1 rounded-md text-[10px] font-bold flex items-center gap-1 uppercase ${
                                isMatch ? 'bg-sky-500/20 text-sky-400' : 'bg-white/5 text-slate-500'
                              }`}>
                                <Zap className="w-3 h-3" />
                                {task.energy}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
