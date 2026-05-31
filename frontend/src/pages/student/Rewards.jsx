import React, { useState } from 'react';
import { Store, Star, Lock, Check } from 'lucide-react';

export default function Rewards() {
  const [coins, setCoins] = useState(650);

  const [shopItems, setShopItems] = useState([
    { id: 1, type: 'Avatar', name: 'Ninja Coder', price: 100, icon: '🥷', unlocked: true, active: true },
    { id: 2, type: 'Avatar', name: 'Robot Bot', price: 200, icon: '🤖', unlocked: false, active: false },
    { id: 3, type: 'Avatar', name: 'Wizard', price: 300, icon: '🧙', unlocked: false, active: false },
    { id: 4, type: 'Theme', name: 'Ocean Blue', price: 150, icon: '🌊', unlocked: true, active: false },
    { id: 5, type: 'Theme', name: 'Sunset', price: 150, icon: '🌅', unlocked: false, active: false },
    { id: 6, type: 'Power-up', name: 'Double XP (24h)', price: 500, icon: '⚡', unlocked: false, active: false },
  ]);

  const unlockItem = (id, price) => {
      if (coins >= price) {
          setCoins(coins - price);
          setShopItems(shopItems.map(item => item.id === id ? {...item, unlocked: true} : item));
      } else {
          alert("Not enough coins!");
      }
  };

  const equipItem = (id, type) => {
      setShopItems(shopItems.map(item => {
          if (item.type === type) {
              return {...item, active: item.id === id};
          }
          return item;
      }));
  };

  return (
    <div className="p-8 max-w-6xl mx-auto h-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-academic-orange/10 rounded-2xl flex items-center justify-center border border-academic-orange/30">
                <Store size={32} className="text-academic-orange" />
            </div>
            <div>
                <h1 className="text-3xl font-heading font-black text-slate-800">Reward Shop</h1>
                <p className="text-slate-500 font-bold mt-1">Spend your hard-earned coins.</p>
            </div>
        </div>
        
        <div className="bg-yellow-50 border border-yellow-200 px-6 py-3 rounded-2xl flex items-center gap-3 shadow-sm">
          <Star size={24} className="text-academic-gold" />
          <span className="font-bold font-mono text-xl text-slate-700">{coins} Coins</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shopItems.map(item => (
              <div key={item.id} className={`academic-card p-6 flex flex-col items-center text-center relative ${!item.unlocked ? 'bg-slate-50' : 'border-academic-blue/30'} transition-all`}>
                  {item.active && (
                      <div className="absolute top-4 right-4 bg-academic-blue text-white p-1.5 rounded-full">
                          <Check size={16} />
                      </div>
                  )}

                  <div className={`w-24 h-24 rounded-full flex items-center justify-center text-5xl mb-6 shadow-sm border-4 ${item.unlocked ? 'bg-white border-slate-200' : 'bg-slate-100 border-slate-200 opacity-70'}`}>
                      {item.icon}
                  </div>
                  
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{item.type}</div>
                  <h3 className="font-bold text-xl text-slate-800 mb-4">{item.name}</h3>
                  
                  <div className="mt-auto w-full">
                      {item.unlocked ? (
                          <button 
                             onClick={() => equipItem(item.id, item.type)}
                             className={`w-full py-2.5 rounded-xl font-bold transition-all ${item.active ? 'bg-slate-200 text-slate-500 cursor-not-allowed' : 'bg-academic-blue text-white hover:bg-blue-700 shadow-md'}`}
                             disabled={item.active}
                          >
                             {item.active ? 'Equipped' : 'Equip'}
                          </button>
                      ) : (
                          <button 
                             onClick={() => unlockItem(item.id, item.price)}
                             className="w-full py-2.5 rounded-xl font-bold bg-yellow-400 hover:bg-yellow-500 text-yellow-900 shadow-md flex items-center justify-center gap-2 transition-all"
                          >
                             <Lock size={16} /> Unlock ({item.price} <Star size={14}/>)
                          </button>
                      )}
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
}
