import React from 'react';
import { MenuItem } from '../types';
import { useOrder } from '../context/OrderContext';
import { Heart, Plus } from 'lucide-react';

interface MenuCardProps {
  item: MenuItem;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  const { addToCart, toggleFavorite, user } = useOrder();
  const isFav = user.favorites.includes(item.id);

  return (
    <div className="relative group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl hover:shadow-red-500/10 transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <button 
          onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id); }}
          className="absolute top-3 right-3 p-2.5 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white transition-all active:scale-95"
        >
          <Heart size={18} className={isFav ? "fill-red-500 text-red-500" : "text-gray-400"} />
        </button>

        {item.isPopular && (
          <span className="absolute bottom-3 left-3 px-3 py-1 text-xs font-bold text-white bg-gradient-to-r from-red-600 to-orange-600 rounded-full shadow-lg">
            Popular
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">{item.name}</h3>
          <span className="text-red-600 font-bold bg-red-50 px-2 py-1 rounded-lg text-sm">₹{item.price.toFixed(0)}</span>
        </div>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 h-10">{item.description}</p>
        
        <button 
          onClick={() => addToCart(item)}
          className="w-full py-2.5 bg-gray-900 hover:bg-red-600 text-white rounded-xl flex items-center justify-center gap-2 transition-colors font-medium text-sm shadow-lg shadow-gray-200 group-hover:shadow-red-200"
        >
          <Plus size={16} />
          Add to Tray
        </button>
      </div>
    </div>
  );
};