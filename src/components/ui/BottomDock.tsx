'use client';

import { motion } from 'framer-motion';
import { useGameStore, ViewState } from '@/store/gameStore';
import { Home, ListPlus, ShoppingBag, Globe } from 'lucide-react';

export default function BottomDock() {
  const { currentView, setCurrentView } = useGameStore();

  const navItems: { id: ViewState; icon: any; label: string }[] = [
    { id: 'sanctuary', icon: Home, label: 'Sanctuary' },
    { id: 'actionLog', icon: ListPlus, label: 'Action Log' },
    { id: 'marketplace', icon: ShoppingBag, label: 'Market' },
    { id: 'globalNetwork', icon: Globe, label: 'Network' },
  ];

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center gap-2 p-2 rounded-2xl backdrop-blur-xl bg-black/40 border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
      >
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          const Icon = item.icon;

          return (
            <motion.button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`relative p-4 rounded-xl flex flex-col items-center gap-1 transition-colors ${
                isActive ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeDockBg"
                  className="absolute inset-0 bg-white/5 rounded-xl border border-white/10"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Icon size={24} className="relative z-10" />
              <span className="text-[10px] font-medium tracking-wide uppercase relative z-10">
                {item.label}
              </span>
              
              {/* Active glow dot */}
              {isActive && (
                <motion.div 
                  layoutId="activeDockDot"
                  className="absolute -bottom-1 w-1 h-1 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,1)]"
                />
              )}
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
