import React from 'react';
import { useOrder } from '../context/OrderContext';
import { MENU_ITEMS } from '../constants';
import { MenuCard } from './MenuCard';
import { Heart, ArrowLeft } from 'lucide-react';

export const WishlistView: React.FC = () => {
  const { user, setActiveView } = useOrder();
  
  const favoriteItems = MENU_ITEMS.filter(item => user.favorites.includes(item.id));

  return (
    <div className="max-w-6xl mx-auto animate-fade-in pb-24">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => setActiveView('CUSTOMER')}
          className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <div>
          <h2 className="text-3xl font-display font-bold text-gray-900 flex items-center gap-2">
            <Heart className="fill-red-600 text-red-600" /> Your Favorites
          </h2>
          <p className="text-gray-500">Quick access to your most loved items.</p>
        </div>
      </div>

      {favoriteItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
           <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-4">
              <Heart size={32} className="text-red-300" />
           </div>
           <h3 className="text-xl font-bold text-gray-900 mb-2">No favorites yet</h3>
           <p className="text-gray-500 mb-6">Heart items from the menu to see them here.</p>
           <button 
             onClick={() => setActiveView('CUSTOMER')}
             className="px-6 py-2 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-colors"
           >
             Browse Menu
           </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteItems.map(item => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};
