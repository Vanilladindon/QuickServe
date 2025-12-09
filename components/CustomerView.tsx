import React, { useState, useEffect } from 'react';
import { MENU_ITEMS, RESTAURANTS } from '../constants';
import { MenuCard } from './MenuCard';
import { getSmartRecommendation } from '../services/geminiService';
import { useOrder } from '../context/OrderContext';
import { Sparkles, Search, Filter, Coffee, Croissant, Utensils, MapPin, Star, ArrowLeft } from 'lucide-react';

export const CustomerView: React.FC = () => {
  const [category, setCategory] = useState<'ALL' | 'COFFEE' | 'PASTRY' | 'SNACK' | 'MEAL'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const { cart, activeRestaurantId, setActiveRestaurantId } = useOrder();

  // If no restaurant selected, show restaurant list
  const currentRestaurant = RESTAURANTS.find(r => r.id === activeRestaurantId);

  const filteredItems = MENU_ITEMS.filter(item => {
    // Only show items for active restaurant
    if (item.restaurantId !== activeRestaurantId) return false;
    
    const matchesCategory = category === 'ALL' || item.category === category;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  useEffect(() => {
    if (!activeRestaurantId) return;
    
    // Debounce AI call
    const timer = setTimeout(async () => {
      const timeOfDay = new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening';
      const rec = await getSmartRecommendation(cart, timeOfDay, filteredItems, currentRestaurant?.name);
      setRecommendation(rec);
    }, 1000);

    return () => clearTimeout(timer);
  }, [cart, activeRestaurantId]);

  // --- Restaurant Selection View ---
  if (!activeRestaurantId) {
    return (
      <div className="max-w-6xl mx-auto animate-fade-in">
        <header className="mb-10 text-center">
          <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">Hungry?</h2>
          <p className="text-gray-500 text-lg">Select a partner to order from.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RESTAURANTS.map((rest) => (
            <div 
              key={rest.id} 
              onClick={() => setActiveRestaurantId(rest.id)}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-red-500/10 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="h-56 overflow-hidden relative">
                <img src={rest.image} alt={rest.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-2xl font-bold text-white mb-1">{rest.name}</h3>
                  <div className="flex items-center gap-4 text-white/80 text-sm">
                    <span className="flex items-center gap-1"><MapPin size={14} /> {rest.location}</span>
                  </div>
                </div>
              </div>
              <div className="p-5 flex justify-between items-center bg-white">
                <span className="flex items-center gap-1 font-bold text-amber-500 bg-amber-50 px-3 py-1 rounded-full text-sm border border-amber-100">
                  <Star size={14} className="fill-amber-500" /> {rest.rating}
                </span>
                <button className="text-red-600 font-bold text-sm group-hover:underline">View Menu &rarr;</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- Menu View ---
  return (
    <div className="pb-24 animate-slide-up">
      {/* Header with Back Button */}
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between mb-8">
        <button 
          onClick={() => setActiveRestaurantId(null)}
          className="flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors font-medium group"
        >
          <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center group-hover:border-red-600 shadow-sm">
             <ArrowLeft size={16} />
          </div>
          Back to Partners
        </button>

        <div className="flex-1 text-center md:text-right">
           <h2 className="text-3xl font-display font-bold text-gray-900">{currentRestaurant?.name}</h2>
           <p className="text-gray-500 flex items-center justify-center md:justify-end gap-1 text-sm"><MapPin size={14}/> {currentRestaurant?.location}</p>
        </div>
      </div>

      {/* Recommendation Section (Minimized) */}
      <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 shadow-md relative overflow-hidden text-white flex items-center justify-between">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        <div className="relative z-10 flex items-center gap-3 w-full">
          <div className="p-2 bg-white/20 rounded-full backdrop-blur-sm shrink-0">
             <Sparkles className="text-yellow-200" size={18} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-xs uppercase tracking-wider opacity-80">Smart Pick</h3>
            <p className="text-base md:text-lg font-serif italic truncate">
              "{recommendation || 'Loading...'}"
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="sticky top-20 z-30 bg-gray-50/95 backdrop-blur-md py-4 mb-6 border-b border-gray-200">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          
          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            {[
              { id: 'ALL', label: 'All', icon: Filter },
              { id: 'COFFEE', label: 'Coffee', icon: Coffee },
              { id: 'PASTRY', label: 'Pastry', icon: Croissant },
              { id: 'SNACK', label: 'Snacks', icon: Utensils },
              { id: 'MEAL', label: 'Meals', icon: Utensils }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap border ${
                  category === cat.id 
                    ? 'bg-gray-900 text-white border-gray-900 shadow-md' 
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                }`}
              >
                <cat.icon size={14} />
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search menu..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-full pl-9 pr-4 py-2 text-sm text-gray-900 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map(item => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
      
      {filteredItems.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl">No items found matching your cravings.</p>
        </div>
      )}
    </div>
  );
};