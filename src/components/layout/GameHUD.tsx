'use client';

import { useGameStore } from '@/store/gameStore';
import { motion } from 'framer-motion';

export default function GameHUD({ children }: { children: React.ReactNode }) {
  const { level, xp, xpToNextLevel, ecoCoins, environmentHealth } = useGameStore();

  const xpPercentage = Math.min((xp / xpToNextLevel) * 100, 100);

  return (
    <div className="relative w-full h-screen overflow-hidden text-white font-sans">
      {/* Background Layer (SanctuaryView) */}
      {children}

      {/* HUD Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none p-6 flex flex-col justify-between">
        
        {/* Top HUD Area */}
        <div className="flex justify-between items-start pointer-events-auto">
          
          {/* Top Left: Profile Stats */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 p-4 rounded-2xl backdrop-blur-md bg-black/20 border border-white/10 shadow-[0_0_15px_rgba(34,197,94,0.1)]"
          >
            {/* Avatar */}
            <div className="w-12 h-12 rounded-full bg-slate-700 border-2 border-emerald-500 overflow-hidden cursor-pointer hover:scale-105 transition-transform">
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=EcoUser" alt="Avatar" />
            </div>
            
            {/* Stats */}
            <div className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className="font-bold text-lg">Level {level}</span>
                <span className="text-emerald-400 text-sm font-medium">{ecoCoins} Coins</span>
              </div>
              <div className="w-32 h-2 bg-black/40 rounded-full mt-1 overflow-hidden border border-white/5">
                <motion.div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-300"
                  initial={{ width: 0 }}
                  animate={{ width: `${xpPercentage}%` }}
                />
              </div>
              <span className="text-xs text-slate-400 mt-1">{xp} / {xpToNextLevel} XP</span>
            </div>
          </motion.div>

          {/* Top Right: Environment Status */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-3 px-5 rounded-2xl backdrop-blur-md bg-black/20 border border-red-500/30 text-right shadow-[0_0_15px_rgba(239,68,68,0.1)]"
          >
            <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Environment</div>
            <div className={`font-bold text-lg ${environmentHealth === 'Critical Smog' ? 'text-red-400' : 'text-emerald-400'}`}>
              {environmentHealth}
            </div>
          </motion.div>

        </div>

        {/* Right Sidebar: Mission Tracker */}
        <div className="absolute right-6 top-1/4 pointer-events-auto">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="w-64 p-5 rounded-2xl backdrop-blur-md bg-black/30 border border-white/10 shadow-lg"
          >
            <h3 className="text-emerald-400 font-bold mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
              <span>Daily Quests</span>
              <span className="flex-1 h-px bg-white/10"></span>
            </h3>
            
            <div className="space-y-3">
              {['Meatless Monday', 'Bike to Work', 'Unplug Devices'].map((quest, i) => (
                <div key={i} className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-5 h-5 rounded border border-white/20 group-hover:border-emerald-400 transition-colors flex items-center justify-center">
                    {/* Checkmark icon could go here */}
                  </div>
                  <span className="text-sm text-slate-300 group-hover:text-white transition-colors">{quest}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
