"use client";

import { useGameStore } from '@/store/gameStore';
import { AnimatePresence, motion } from 'framer-motion';
import GameHUD from '@/components/layout/GameHUD';
import SanctuaryView from '@/components/views/SanctuaryView';
import AuthScreen from '@/components/views/AuthScreen';
import Onboarding from '@/components/views/Onboarding';
import { useEffect, useState } from 'react';

export default function Home() {
  const { authState } = useGameStore();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by only rendering after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative w-full h-screen bg-black overflow-hidden">
      <AnimatePresence mode="wait">
        
        {authState === 'unauthenticated' && (
          <motion.div key="auth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
            <AuthScreen />
          </motion.div>
        )}

        {authState === 'onboarding' && (
          <motion.div key="onboard" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -50 }}>
            <Onboarding />
          </motion.div>
        )}

        {authState === 'authenticated' && (
          <motion.div key="game" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
            <GameHUD>
              <SanctuaryView />
            </GameHUD>
          </motion.div>
        )}

      </AnimatePresence>
    </main>
  );
}