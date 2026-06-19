'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { Bike, Leaf, Zap, X, Trash2, Droplets, Smartphone } from 'lucide-react';

export default function ActionLog() {
  const { logAction, setCurrentView } = useGameStore();

  const handleAction = (type: 'commute' | 'diet' | 'home' | 'waste' | 'water' | 'digital') => {
    logAction(type);
    // Visual feedback could be added here later (e.g. toast notification)
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="absolute inset-0 flex items-center justify-center z-40 p-6 bg-black/60 backdrop-blur-md"
      onClick={() => setCurrentView('sanctuary')}
    >
      <div 
        className="w-full max-w-5xl h-[80vh] flex flex-col bg-slate-900/80 border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex justify-between items-center p-8 border-b border-white/10 bg-slate-800/50">
          <div>
            <h2 className="text-3xl font-black text-white tracking-wide">Action Log</h2>
            <p className="text-slate-400 mt-2 text-lg">Record your real-world sustainable actions to grow your Sanctuary.</p>
          </div>
          <button 
            onClick={() => setCurrentView('sanctuary')} 
            className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={28} />
          </button>
        </div>

        {/* Grid Area */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full items-start">
            
            {/* Action Card: Commute */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleAction('commute')}
              className="group relative h-80 flex flex-col items-center justify-center p-8 rounded-3xl border border-sky-500/30 bg-gradient-to-b from-sky-900/40 to-sky-950/40 hover:border-sky-400 transition-all shadow-lg"
            >
              <div className="absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full bg-sky-500/20 text-sky-300">
                +50 XP | +20 Coins
              </div>
              <div className="w-24 h-24 mb-6 rounded-full bg-sky-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Bike className="text-sky-400" size={48} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Sustainable Commute</h3>
              <p className="text-sky-200/60 text-center">Biked, walked, or took public transit instead of driving.</p>
            </motion.button>

            {/* Action Card: Diet */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleAction('diet')}
              className="group relative h-80 flex flex-col items-center justify-center p-8 rounded-3xl border border-emerald-500/30 bg-gradient-to-b from-emerald-900/40 to-emerald-950/40 hover:border-emerald-400 transition-all shadow-lg"
            >
              <div className="absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
                +30 XP | +15 Coins
              </div>
              <div className="w-24 h-24 mb-6 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Leaf className="text-emerald-400" size={48} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Plant-Based Diet</h3>
              <p className="text-emerald-200/60 text-center">Skipped meat for a meal to save water and reduce emissions.</p>
            </motion.button>

            {/* Action Card: Home */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleAction('home')}
              className="group relative h-80 flex flex-col items-center justify-center p-8 rounded-3xl border border-amber-500/30 bg-gradient-to-b from-amber-900/40 to-amber-950/40 hover:border-amber-400 transition-all shadow-lg"
            >
              <div className="absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300">
                +20 XP | +10 Coins
              </div>
              <div className="w-24 h-24 mb-6 rounded-full bg-amber-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Zap className="text-amber-400" size={48} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Home Efficiency</h3>
              <p className="text-amber-200/60 text-center">Unplugged idle devices, turned off lights, or optimized AC.</p>
            </motion.button>

            {/* Action Card: Waste */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleAction('waste')}
              className="group relative h-80 flex flex-col items-center justify-center p-8 rounded-3xl border border-purple-500/30 bg-gradient-to-b from-purple-900/40 to-purple-950/40 hover:border-purple-400 transition-all shadow-lg"
            >
              <div className="absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full bg-purple-500/20 text-purple-300">
                +25 XP | +10 Coins
              </div>
              <div className="w-24 h-24 mb-6 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Trash2 className="text-purple-400" size={48} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Zero-Waste</h3>
              <p className="text-purple-200/60 text-center">Composted food scraps or completely avoided single-use plastics.</p>
            </motion.button>

            {/* Action Card: Water */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleAction('water')}
              className="group relative h-80 flex flex-col items-center justify-center p-8 rounded-3xl border border-blue-500/30 bg-gradient-to-b from-blue-900/40 to-blue-950/40 hover:border-blue-400 transition-all shadow-lg"
            >
              <div className="absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full bg-blue-500/20 text-blue-300">
                +20 XP | +8 Coins
              </div>
              <div className="w-24 h-24 mb-6 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Droplets className="text-blue-400" size={48} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Water Saver</h3>
              <p className="text-blue-200/60 text-center">Took an under-5 minute shower or saved gallons of water.</p>
            </motion.button>

            {/* Action Card: Digital */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleAction('digital')}
              className="group relative h-80 flex flex-col items-center justify-center p-8 rounded-3xl border border-indigo-500/30 bg-gradient-to-b from-indigo-900/40 to-indigo-950/40 hover:border-indigo-400 transition-all shadow-lg"
            >
              <div className="absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300">
                +15 XP | +5 Coins
              </div>
              <div className="w-24 h-24 mb-6 rounded-full bg-indigo-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Smartphone className="text-indigo-400" size={48} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Digital Footprint</h3>
              <p className="text-indigo-200/60 text-center">Cleared out old emails and cloud storage to reduce server load.</p>
            </motion.button>

          </div>
        </div>

      </div>
    </motion.div>
  );
}
