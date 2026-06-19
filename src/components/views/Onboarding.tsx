'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { ChevronRight, Droplet, Zap, Car } from 'lucide-react';

const AVATARS = [
  'https://api.dicebear.com/7.x/bottts/svg?seed=EcoUser',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Flora',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Terra',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Aqua',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Aero',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Solar',
];

export default function Onboarding() {
  const { username, completeOnboarding } = useGameStore();
  const [step, setStep] = useState(1);
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  
  // Sliders: 1 = Worst (High Emission), 10 = Best (Low Emission)
  const [diet, setDiet] = useState(5);
  const [commute, setCommute] = useState(5);
  const [energy, setEnergy] = useState(5);

  const handleComplete = () => {
    // Calculate starting level based on survey (Average of the 3 sliders)
    // Average will be between 1 and 10
    const startingLevel = Math.round((diet + commute + energy) / 3);
    completeOnboarding(startingLevel, selectedAvatar);
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/90 backdrop-blur-xl font-sans">
      <div className="w-full max-w-2xl p-8">
        
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col items-center"
            >
              <h2 className="text-3xl font-bold text-white mb-2">Welcome, {username}</h2>
              <p className="text-emerald-400 mb-8 font-medium">Choose your digital proxy.</p>
              
              <div className="grid grid-cols-3 gap-6 mb-10">
                {AVATARS.map((url, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedAvatar(url)}
                    className={`w-24 h-24 rounded-2xl cursor-pointer border-4 transition-all ${selectedAvatar === url ? 'border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)] scale-110' : 'border-slate-800 opacity-50 hover:opacity-100'}`}
                  >
                    <img src={url} alt={`Avatar ${i}`} className="w-full h-full rounded-xl bg-slate-800" />
                  </motion.div>
                ))}
              </div>

              <button 
                onClick={() => setStep(2)}
                className="bg-white text-black font-bold py-3 px-8 rounded-full flex items-center gap-2 hover:bg-slate-200 transition-colors"
              >
                Next Phase <ChevronRight size={20} />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full"
            >
              <h2 className="text-3xl font-bold text-white mb-2 text-center">Establish Baseline</h2>
              <p className="text-slate-400 mb-8 text-center text-sm">Be honest. This configures your starting environment.</p>

              <div className="space-y-8 bg-black/40 p-8 rounded-3xl border border-white/10">
                
                {/* Diet Slider */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2 text-white font-medium"><Droplet size={16} className="text-emerald-400"/> Diet / Consumption</span>
                    <span className="text-slate-500">Meat-Heavy ↔ Plant-Based</span>
                  </div>
                  <input 
                    type="range" min="1" max="10" 
                    value={diet} onChange={(e) => setDiet(Number(e.target.value))}
                    className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Commute Slider */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2 text-white font-medium"><Car size={16} className="text-emerald-400"/> Daily Commute</span>
                    <span className="text-slate-500">Gas Car ↔ Bike / Walk</span>
                  </div>
                  <input 
                    type="range" min="1" max="10" 
                    value={commute} onChange={(e) => setCommute(Number(e.target.value))}
                    className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Energy Slider */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2 text-white font-medium"><Zap size={16} className="text-emerald-400"/> Home Energy Use</span>
                    <span className="text-slate-500">High Waste ↔ Highly Efficient</span>
                  </div>
                  <input 
                    type="range" min="1" max="10" 
                    value={energy} onChange={(e) => setEnergy(Number(e.target.value))}
                    className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

              </div>

              <div className="mt-8 flex justify-between items-center">
                <button onClick={() => setStep(1)} className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
                  ← Back
                </button>
                <button 
                  onClick={handleComplete}
                  className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-3 px-8 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-colors"
                >
                  Generate Sanctuary
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
