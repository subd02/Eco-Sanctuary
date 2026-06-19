'use client';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { Globe, X } from 'lucide-react';

const LEADERBOARD = [
  { rank: 1, name: 'EcoWarrior99', xp: 12500, avatar: 'bottts' },
  { rank: 2, name: 'GreenThumb', xp: 11200, avatar: 'avataaars' },
  { rank: 3, name: 'PlanetSaver', xp: 9800, avatar: 'micah' },
  { rank: 4, name: 'You', xp: 0, avatar: 'bottts', isUser: true },
  { rank: 5, name: 'CarbonZero', xp: 450, avatar: 'lorelei' },
];

export default function GlobalNetwork() {
  const { xp, setCurrentView } = useGameStore();

  // Update user's mock rank based on their actual XP
  const sortedLeaderboard = [...LEADERBOARD].map(u => u.isUser ? { ...u, xp } : u).sort((a, b) => b.xp - a.xp);
  // Re-rank
  sortedLeaderboard.forEach((u, i) => u.rank = i + 1);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="absolute inset-0 flex items-center justify-center z-40 p-4 bg-black/60 backdrop-blur-sm"
      onClick={() => setCurrentView('sanctuary')}
    >
      <div 
        className="w-full max-w-2xl bg-black/80 border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        
        <button onClick={() => setCurrentView('sanctuary')} className="absolute top-6 right-6 text-slate-400 hover:text-white z-10">
          <X size={24} />
        </button>

        <div className="p-8 text-center border-b border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-emerald-900/20" />
          <Globe className="w-16 h-16 text-emerald-400 mx-auto mb-4 relative z-10" />
          <h2 className="text-3xl font-bold text-white relative z-10">Global Network</h2>
          <p className="text-slate-400 relative z-10">See how you rank against the world.</p>
        </div>

        <div className="p-4 max-h-[50vh] overflow-y-auto">
          <div className="space-y-2">
            {sortedLeaderboard.map((user) => (
              <div 
                key={user.name} 
                className={`flex items-center gap-4 p-4 rounded-2xl border ${
                  user.isUser ? 'bg-emerald-900/20 border-emerald-500/50' : 'bg-white/5 border-white/5'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  user.rank === 1 ? 'bg-yellow-500 text-black' : 
                  user.rank === 2 ? 'bg-slate-300 text-black' : 
                  user.rank === 3 ? 'bg-amber-600 text-white' : 'text-slate-400'
                }`}>
                  {user.rank}
                </div>
                
                <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/${user.avatar}/svg?seed=${user.name}`} alt={user.name} />
                </div>
                
                <div className="flex-1">
                  <div className="text-white font-bold">{user.name} {user.isUser && '(You)'}</div>
                </div>
                
                <div className="text-right">
                  <div className="text-emerald-400 font-bold">{user.xp} XP</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
