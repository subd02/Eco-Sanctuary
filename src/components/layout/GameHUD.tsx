'use client';

import { useGameStore } from '@/store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Activity, ShoppingBag, Globe, Info } from 'lucide-react';
import { useEffect } from 'react';
import ActionLog from '@/components/views/ActionLog';
import Marketplace from '@/components/views/Marketplace';
import GlobalNetwork from '@/components/views/GlobalNetwork';
import ImpactSummary from '@/components/views/ImpactSummary'; // New view
import Profile from '@/components/views/Profile';

export default function GameHUD({ children }: { children: React.ReactNode }) {
  const { 
    level, 
    xp, 
    xpToNextLevel, 
    ecoCoins, 
    streak,
    streakMultiplier,
    username, 
    avatar, 
    currentView, 
    setCurrentView,
    environmentHealth,
    checkDailyReset,
    devShiftTimeBack,
    devResetToLevel1,
    quests,
    completeQuest
  } = useGameStore();

  useEffect(() => {
    checkDailyReset();
    if (ecoCoins < 5000) {
      useGameStore.getState().addEcoCoins(5000);
    }
  }, [checkDailyReset, ecoCoins]);

  // Calculate XP percentage for the progress bar
  const xpPercentage = Math.min(100, Math.max(0, (xp / xpToNextLevel) * 100));

  return (
    <div className="relative w-full h-screen overflow-hidden text-white font-sans">
      {/* Background Layer (SanctuaryView) */}
      {children}

      {/* Dynamic Modals / Views */}
      <AnimatePresence>
        {currentView === 'actionLog' && <ActionLog />}
        {currentView === 'marketplace' && <Marketplace />}
        {currentView === 'globalNetwork' && <GlobalNetwork />}
        {currentView === 'impactSummary' && <ImpactSummary />}
        {currentView === 'profile' && <Profile />}
      </AnimatePresence>

      <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-6">
      
        {/* Top Bar: Profile & Stats */}
        <div className="flex justify-between items-start pointer-events-auto">
          
          {/* Left: Player Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-black/30 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-center gap-4 shadow-lg"
          >
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center overflow-hidden cursor-pointer hover:scale-105 transition-transform" onClick={() => setCurrentView('profile')}>
              <img src={avatar} alt="Avatar" className="w-10 h-10 object-cover" />
            </div>
            <div>
              <h2 className="text-white font-bold tracking-wide">{username}</h2>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-emerald-400 font-black text-xl">Level {level}</span>
                {process.env.NODE_ENV === 'development' && (
                  <button 
                    onClick={devResetToLevel1}
                    className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 border border-rose-500/30 transition-colors"
                  >
                    Reset Lvl 1
                  </button>
                )}
                <span className="text-amber-400 font-bold text-sm">Ⓞ {ecoCoins}</span>
                {streak > 0 && (
                  <button 
                    onClick={process.env.NODE_ENV === 'development' ? devShiftTimeBack : undefined}
                    className={`text-xs px-2 py-0.5 rounded-md font-bold transition-all flex items-center gap-1 ${
                      process.env.NODE_ENV === 'development' ? 'cursor-pointer hover:bg-orange-500/30' : 'cursor-default'
                    } bg-orange-500/20 text-orange-400 border border-orange-500/30`}
                    title={process.env.NODE_ENV === 'development' ? "Dev: Shift time back 24h" : ""}
                  >
                    🔥 {streak}-Day ({streakMultiplier.toFixed(1)}x XP)
                  </button>
                )}
              </div>
              {/* XP Bar */}
              <div className="w-48 h-2 bg-black/50 rounded-full mt-2 overflow-hidden border border-white/5">
                <motion.div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-300"
                  initial={{ width: 0 }}
                  animate={{ width: `${xpPercentage}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>
              <p className="text-xs text-slate-400 mt-1 font-mono">{xp} / {xpToNextLevel} XP</p>
            </div>
          </motion.div>

          {/* Right: Environment Status */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-black/30 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-lg text-right"
          >
            <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-1">Environment</p>
            <p className={`font-black text-lg ${
              environmentHealth === 'Critical Smog' ? 'text-rose-500' :
              environmentHealth === 'Neutral' ? 'text-amber-400' :
              'text-emerald-400'
            }`}>
              {environmentHealth}
            </p>
          </motion.div>
        </div>

        {/* Middle/Bottom section depending on current view */}
        <div className="flex-1 relative">
          {currentView === 'sanctuary' && (
            <>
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
                    {quests.map((quest) => (
                      <div 
                        key={quest.id} 
                        className={`flex items-center gap-3 group transition-colors ${quest.completed ? 'opacity-50 cursor-default' : 'cursor-pointer hover:opacity-80'}`}
                        onClick={() => !quest.completed && completeQuest(quest.id)}
                      >
                        <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${quest.completed ? 'bg-emerald-500 border-emerald-500 text-black' : 'border-white/20 group-hover:border-emerald-400 text-transparent group-hover:text-emerald-400/30'}`}>
                          {quest.completed ? '✓' : '✓'}
                        </div>
                        <span className={`text-sm transition-colors ${quest.completed ? 'text-emerald-400 line-through' : 'text-slate-300 group-hover:text-white'}`}>
                          {quest.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </>
          )}
        </div>

        {/* Bottom Bar: Navigation */}
        <div className="flex justify-center pointer-events-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-black/40 backdrop-blur-md rounded-full p-2 border border-white/10 flex gap-2 shadow-2xl"
          >
            <NavButton 
              active={currentView === 'sanctuary'} 
              onClick={() => setCurrentView('sanctuary')}
              icon={<Home size={20} />} 
              label="Sanctuary" 
            />
            <NavButton 
              active={currentView === 'actionLog'} 
              onClick={() => setCurrentView('actionLog')}
              icon={<Activity size={20} />} 
              label="Action Log" 
            />
            <NavButton 
              active={currentView === 'impactSummary'} 
              onClick={() => setCurrentView('impactSummary')}
              icon={<Info size={20} />} 
              label="Impact" 
            />
            <NavButton 
              active={currentView === 'marketplace'} 
              onClick={() => setCurrentView('marketplace')}
              icon={<ShoppingBag size={20} />} 
              label="Market" 
            />
            <NavButton 
              active={currentView === 'globalNetwork'} 
              onClick={() => setCurrentView('globalNetwork')}
              icon={<Globe size={20} />} 
              label="Network" 
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-20 h-16 rounded-full transition-all duration-300 ${
        active 
          ? 'bg-emerald-500/20 text-emerald-400' 
          : 'text-slate-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <div className={`${active ? 'scale-110 mb-1' : 'scale-100 mb-1'} transition-transform duration-300`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold tracking-wider uppercase">{label}</span>
      {active && (
        <motion.div 
          layoutId="navIndicator"
          className="absolute bottom-1 w-1 h-1 rounded-full bg-emerald-400" 
        />
      )}
    </button>
  );
}
