'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';

export default function SanctuaryView() {
  const { level } = useGameStore();

  // Determine background based on level
  let bgClasses = 'bg-gradient-to-br from-slate-900 via-zinc-800 to-stone-900';
  if (level >= 4 && level < 8) {
    bgClasses = 'bg-gradient-to-br from-teal-900 via-emerald-800 to-green-900';
  } else if (level >= 8) {
    bgClasses = 'bg-gradient-to-br from-sky-400 via-emerald-400 to-green-500';
  }

  return (
    <div className={`absolute inset-0 z-0 transition-colors duration-1000 ease-in-out ${bgClasses} overflow-hidden`}>
      {/* Level 1: Barren State - Smog and Ash */}
      {level < 4 && (
        <>
          {/* Smog Clouds */}
          <motion.div
            className="absolute top-1/4 left-[-20%] w-[150%] h-[50%] bg-white/5 blur-[100px] rounded-[100%]"
            animate={{ x: ['0%', '20%', '-10%', '0%'] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute bottom-0 right-[-10%] w-[120%] h-[40%] bg-yellow-900/10 blur-[80px] rounded-[100%]"
            animate={{ x: ['0%', '-15%', '5%', '0%'] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          />
          
          {/* Floating Ash Particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-stone-500/40 rounded-full"
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              }}
              animate={{
                y: [null, -100, Math.random() * 200 - 100],
                x: [null, Math.random() * 200 - 100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </>
      )}

      {/* Future Levels Placeholder (Trees, waterfalls, etc.) */}
      {level >= 4 && (
        <div className="absolute inset-0 flex items-center justify-center opacity-30 text-white font-bold text-4xl">
          {level >= 8 ? 'Lush Forest Unlocked' : 'Green Grass Unlocked'}
        </div>
      )}
    </div>
  );
}
