'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { Leaf, Bike, Zap, TreePine, Droplets, Wind, ArrowRight, Globe } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function ImpactSummary() {
  const { quests, setCurrentView, lastActiveDate } = useGameStore();

  const completedQuests = quests.filter(q => q.completed);
  const isPerfectDay = completedQuests.length === quests.length;

  const impactData = [
    {
      id: 'quest1', // Meatless Monday
      icon: <Leaf className="text-emerald-400" size={32} />,
      title: 'Plant-Based Power',
      desc: 'Eating vegetarian today saved approximately 1,500 liters of water and reduced carbon emissions by 2.5 kg. That is the equivalent of planting a small tree!',
      color: 'bg-emerald-500/10 border-emerald-500/30'
    },
    {
      id: 'quest2', // Bike to Work
      icon: <Bike className="text-sky-400" size={32} />,
      title: 'Emission-Free Commute',
      desc: 'By choosing to bike instead of drive, you prevented 3 kg of CO2 from entering the atmosphere. The air in your virtual sanctuary is visibly cleaner.',
      color: 'bg-sky-500/10 border-sky-500/30'
    },
    {
      id: 'quest3', // Unplug Devices
      icon: <Zap className="text-amber-400" size={32} />,
      title: 'Energy Conservation',
      desc: 'Unplugging devices saved phantom energy, enough to power a small LED lightbulb continuously for an entire week.',
      color: 'bg-amber-500/10 border-amber-500/30'
    }
  ];

  // Mock data for charts based on completed quests
  const pieData = [
    { name: 'Water Saved', value: completedQuests.some(q => q.id === 'quest1') ? 45 : 10, color: '#38bdf8' },
    { name: 'Carbon Reduced', value: completedQuests.some(q => q.id === 'quest2') ? 35 : 15, color: '#34d399' },
    { name: 'Energy Conserved', value: completedQuests.some(q => q.id === 'quest3') ? 20 : 5, color: '#fbbf24' },
  ];

  const barData = [
    { name: 'Mon', impact: 400 },
    { name: 'Tue', impact: 300 },
    { name: 'Wed', impact: 550 },
    { name: 'Thu', impact: 200 },
    { name: 'Fri', impact: completedQuests.length * 150 + 50 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="absolute inset-0 z-50 flex items-center justify-center p-6 pointer-events-auto"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setCurrentView('sanctuary')} />
      
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-700 rounded-3xl p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
        
        {/* Header */}
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-emerald-400"
          >
            <Globe className="text-emerald-400" size={40} />
          </motion.div>
          <h2 className="text-3xl font-black text-white tracking-wide">Daily Impact Summary</h2>
          <p className="text-slate-400 mt-2 text-lg">Here is how your actions on {lastActiveDate} helped the Earth.</p>
        </div>

        {completedQuests.length === 0 ? (
          <div className="text-center py-12 bg-slate-800/50 rounded-2xl border border-dashed border-slate-600">
            <Wind className="text-slate-500 mx-auto mb-4" size={48} />
            <h3 className="text-xl font-bold text-slate-300">No impact recorded yet today.</h3>
            <p className="text-slate-500 mt-2">Complete your Daily Quests in the Sanctuary to see your real-world impact here!</p>
            <button 
              onClick={() => setCurrentView('sanctuary')}
              className="mt-6 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-colors"
            >
              Return to Sanctuary
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            
            {/* Charts Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              
              {/* Pie Chart */}
              <div>
                <h3 className="text-lg font-bold text-white mb-2 text-center">Impact Distribution</h3>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                        itemStyle={{ color: '#fff' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 text-sm mt-2">
                  {pieData.map(entry => (
                    <div key={entry.name} className="flex items-center gap-1 text-slate-300">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                      {entry.name}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bar Chart */}
              <div>
                <h3 className="text-lg font-bold text-white mb-2 text-center">Weekly Trend</h3>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        cursor={{ fill: '#334155' }}
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                      />
                      <Bar dataKey="impact" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Quests Breakdown */}
            <h3 className="text-xl font-bold text-white border-b border-white/10 pb-2">Today's Contributions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {completedQuests.map((quest, index) => {
                const data = impactData.find(d => d.id === quest.id) || {
                  icon: <TreePine className="text-emerald-400" size={32} />,
                  title: quest.title,
                  desc: 'Your eco-friendly action positively impacted the environment today!',
                  color: 'bg-slate-800 border-slate-700'
                };

                return (
                  <motion.div 
                    key={quest.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-6 rounded-2xl border ${data.color} flex flex-col`}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-black/30 rounded-xl">
                        {data.icon}
                      </div>
                      <h3 className="text-xl font-bold text-white">{data.title}</h3>
                    </div>
                    <p className="text-slate-300 leading-relaxed flex-1">
                      {data.desc}
                    </p>
                    <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                      <span className="text-sm font-bold text-emerald-400">+{quest.xpReward} XP Earned</span>
                      <span className="text-sm font-bold text-amber-400">+{quest.xpReward / 2} Coins</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {isPerfectDay && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 p-6 bg-gradient-to-r from-emerald-900 to-sky-900 rounded-2xl border border-emerald-500/50 flex items-center justify-between"
          >
            <div>
              <h3 className="text-2xl font-black text-white flex items-center gap-2">
                <Globe className="text-emerald-400" /> Perfect Day!
              </h3>
              <p className="text-emerald-200 mt-1">You completed all your daily eco-actions.</p>
            </div>
            <button 
              onClick={() => setCurrentView('sanctuary')}
              className="px-6 py-3 bg-white text-emerald-900 font-bold rounded-xl flex items-center gap-2 hover:bg-emerald-100 transition-colors"
            >
              View Sanctuary <ArrowRight size={20} />
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
