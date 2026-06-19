'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { User, LogOut, ArrowLeft, ShieldCheck, Zap, Coins } from 'lucide-react';

export default function Profile() {
  const { 
    username, 
    avatar, 
    level, 
    xp, 
    xpToNextLevel, 
    ecoCoins, 
    streak, 
    streakMultiplier,
    setCurrentView,
    logout
  } = useGameStore();

  const xpPercentage = Math.min(100, Math.max(0, (xp / xpToNextLevel) * 100));

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="absolute inset-0 z-50 flex items-center justify-center p-6 pointer-events-auto"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setCurrentView('sanctuary')} />
      
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
        
        {/* Back Button */}
        <button 
          onClick={() => setCurrentView('sanctuary')} 
          className="absolute top-6 left-6 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={28} />
        </button>

        {/* Header */}
        <div className="text-center mb-10 mt-4">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="w-32 h-32 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-emerald-400 overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.3)]"
          >
            <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
          </motion.div>
          <h2 className="text-4xl font-black text-white tracking-wide">{username}</h2>
          <div className="flex items-center justify-center gap-2 mt-2 text-emerald-400 font-bold text-xl">
            <ShieldCheck size={24} /> Level {level} Eco-Guardian
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          
          {/* XP & Level Progress */}
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 col-span-1 md:col-span-2">
            <div className="flex justify-between items-end mb-2">
              <span className="text-slate-300 font-bold">Experience Progress</span>
              <span className="text-emerald-400 font-black">{xp} / {xpToNextLevel} XP</span>
            </div>
            <div className="w-full h-4 bg-black/50 rounded-full overflow-hidden border border-white/5">
              <motion.div 
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-300"
                initial={{ width: 0 }}
                animate={{ width: `${xpPercentage}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
            <p className="text-slate-500 text-sm mt-2 text-center">
              Complete Daily Quests or use the Action Log to earn more XP!
            </p>
          </div>

          {/* EcoCoins */}
          <div className="bg-amber-500/10 border border-amber-500/30 p-6 rounded-2xl flex flex-col items-center justify-center">
            <Coins className="text-amber-400 mb-2" size={32} />
            <h3 className="text-slate-300 font-bold">EcoCoins Balance</h3>
            <span className="text-3xl font-black text-amber-400 mt-1">Ⓞ {ecoCoins}</span>
          </div>

          {/* Streak */}
          <div className="bg-orange-500/10 border border-orange-500/30 p-6 rounded-2xl flex flex-col items-center justify-center">
            <Zap className="text-orange-400 mb-2" size={32} />
            <h3 className="text-slate-300 font-bold">Current Streak</h3>
            <div className="flex items-end gap-2 mt-1">
              <span className="text-3xl font-black text-orange-400">{streak} Days</span>
            </div>
            <span className="text-orange-300/80 text-sm mt-1 font-bold">({streakMultiplier.toFixed(1)}x Multiplier)</span>
          </div>

        </div>

        {/* Logout Button */}
        <div className="mt-8 border-t border-slate-700 pt-8 flex justify-center">
          <button 
            onClick={() => {
              logout();
            }}
            className="group relative px-8 py-4 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-2xl font-black tracking-widest uppercase transition-all flex items-center gap-3 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-rose-600/0 via-rose-600/20 to-rose-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            <LogOut size={24} /> Log Out & Reset Demo
          </button>
        </div>

      </div>
    </motion.div>
  );
}
