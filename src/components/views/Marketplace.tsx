'use client';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { ShoppingBag, Zap, Gift, Wind, X, Check } from 'lucide-react';

const ITEMS = [
  { id: 'wind_turbine', name: 'Wind Turbine', type: 'island', cost: 500, icon: Wind, description: 'Add a clean energy turbine to your Sanctuary.' },
  { id: 'solar_panel', name: 'Solar Panels', type: 'island', cost: 750, icon: Zap, description: 'Power your island with the sun.' },
  { id: 'spotify', name: '10% Spotify Premium', type: 'reward', cost: 1000, icon: Gift, description: 'Real-world reward code.' },
  { id: 'coffee', name: 'Free Coffee Voucher', type: 'reward', cost: 300, icon: Gift, description: 'Redeem at participating eco-cafes.' },
];

export default function Marketplace() {
  const { ecoCoins, purchaseItem, setCurrentView, islandItems } = useGameStore();

  const handlePurchase = (item: typeof ITEMS[0]) => {
    if (item.type === 'island') {
      purchaseItem(item.id, item.cost);
    } else {
      // Logic for real world rewards... for now just deduct
      if (ecoCoins >= item.cost) {
        useGameStore.getState().addEcoCoins(-item.cost);
        alert(`Claimed ${item.name}! Check your email for the code.`);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="absolute inset-0 flex items-center justify-center z-40 p-4 bg-black/60 backdrop-blur-sm"
      onClick={() => setCurrentView('sanctuary')}
    >
      <div 
        className="w-full max-w-4xl h-[80vh] flex flex-col bg-black/80 border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex justify-between items-center p-8 border-b border-white/10">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <ShoppingBag className="text-emerald-400" /> Marketplace
            </h2>
            <p className="text-slate-400 mt-2">Spend your hard-earned EcoCoins.</p>
          </div>
          <div className="text-right pr-12">
            <div className="text-sm text-slate-400">Your Balance</div>
            <div className="text-2xl font-bold text-emerald-400">{ecoCoins} Coins</div>
          </div>
          <button onClick={() => setCurrentView('sanctuary')} className="absolute top-8 right-8 text-slate-400 hover:text-white">
            <X size={32} />
          </button>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ITEMS.map(item => {
              const isPurchased = item.type === 'reward' && islandItems.includes(item.id);
              const countOwned = islandItems.filter(id => id === item.id).length;

              return (
                <div key={item.id} className={`bg-white/5 border ${isPurchased ? 'border-emerald-500/50' : 'border-white/10 hover:border-emerald-500/30'} rounded-2xl p-6 flex items-start gap-4 transition-colors group`}>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border ${isPurchased ? 'bg-emerald-900/50 text-emerald-300 border-emerald-500/50' : 'bg-emerald-900/30 text-emerald-400 border-emerald-500/20'}`}>
                    {isPurchased ? <Check size={32} /> : <item.icon size={32} />}
                  </div>
                  <div className="flex-1">
                    <div className="text-xs uppercase tracking-wider text-emerald-400 font-bold mb-1 flex justify-between">
                      <span>{item.type === 'island' ? 'Virtual Upgrade' : 'Real Reward'}</span>
                      {countOwned > 0 && item.type === 'island' && <span>(Owned: {countOwned})</span>}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                    <p className="text-slate-400 text-sm mb-4">{item.description}</p>
                    
                    <button 
                      onClick={() => handlePurchase(item)}
                      disabled={ecoCoins < item.cost || isPurchased}
                      className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
                        isPurchased 
                        ? 'bg-emerald-500/20 text-emerald-400 cursor-not-allowed'
                        : ecoCoins >= item.cost 
                          ? 'bg-emerald-500 hover:bg-emerald-400 text-black' 
                          : 'bg-white/5 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {isPurchased ? 'Purchased' : `${item.cost} Coins`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
