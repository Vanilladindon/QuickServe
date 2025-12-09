import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { ShoppingBag, User, ChefHat, Zap, UtensilsCrossed, Heart } from 'lucide-react';
import { CartSheet } from './CartSheet';
import { PaymentModal } from './PaymentModal';

interface LayoutProps {
  children: React.ReactNode;
}

const Toast: React.FC<{ message: string | null }> = ({ message }) => {
  if (!message) return null;
  return (
    <div className="fixed top-24 right-4 z-[100] animate-slide-left pointer-events-none">
      <div className="bg-gray-900/95 backdrop-blur text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-gray-800">
        <div className="w-2 h-2 rounded-full bg-green-500" />
        <span className="font-medium text-sm">{message}</span>
      </div>
    </div>
  );
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { activeView, setActiveView, cart, placeOrder, notification, user } = useOrder();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [pendingScheduleTime, setPendingScheduleTime] = useState<number | undefined>(undefined);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handlePaymentComplete = () => {
    placeOrder(pendingScheduleTime);
    setIsPaymentOpen(false);
    setIsCartOpen(false);
    setPendingScheduleTime(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col font-sans">
      <Toast message={notification} />
      
      {/* Top Navigation Bar - Sticky */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 h-16 sm:h-20 shadow-sm">
        <div className="container mx-auto px-4 h-full flex justify-between items-center">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2 group cursor-pointer select-none" 
            onClick={() => setActiveView('CUSTOMER')}
          >
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/30 transform group-hover:rotate-3 transition-transform">
               <Zap className="text-white fill-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 leading-none font-display">
                QuickServe
              </h1>
              <p className="text-[10px] text-red-600 font-bold tracking-widest uppercase">Campus Kitchens</p>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* View Switcher (Desktop) */}
            <div className="hidden md:flex bg-gray-100 rounded-full p-1 border border-gray-200 mr-2">
              <button 
                onClick={() => setActiveView('CUSTOMER')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${activeView === 'CUSTOMER' || activeView === 'WISHLIST' || activeView === 'PROFILE' ? 'bg-red-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
              >
                Order
              </button>
              <button 
                onClick={() => setActiveView('PARTNER')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${activeView === 'PARTNER' ? 'bg-gray-800 text-white shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
              >
                Partner
              </button>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button 
                onClick={() => setActiveView('WISHLIST')}
                className={`p-2 rounded-full transition-colors ${activeView === 'WISHLIST' ? 'bg-red-50 text-red-600' : 'text-gray-500 hover:text-red-600 hover:bg-gray-100'}`}
                title="Wishlist"
              >
                <Heart size={20} className={activeView === 'WISHLIST' ? "fill-current" : ""} />
              </button>

              <button 
                onClick={() => setActiveView('PROFILE')}
                className={`p-2 rounded-full transition-colors flex items-center gap-2 ${activeView === 'PROFILE' ? 'bg-red-50 text-red-600' : 'text-gray-500 hover:text-red-600 hover:bg-gray-100'}`}
                title="Profile"
              >
                {user.profilePhoto ? (
                  <img src={user.profilePhoto} alt="Profile" className="w-6 h-6 rounded-full object-cover border border-gray-200" />
                ) : (
                  <User size={20} />
                )}
              </button>
              
              {/* Partner Toggle Mobile */}
              <button 
                onClick={() => setActiveView(activeView === 'PARTNER' ? 'CUSTOMER' : 'PARTNER')}
                className="md:hidden p-2 text-gray-500 hover:text-gray-900"
              >
                {activeView === 'PARTNER' ? <UtensilsCrossed size={20} /> : <ChefHat size={20} />}
              </button>

              {/* Cart Trigger */}
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-700 hover:text-red-600 transition-colors ml-1"
              >
                <ShoppingBag size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-md animate-bounce-short">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area - Scrollable */}
      <main className="flex-1 container mx-auto px-4 pt-24 sm:pt-28 pb-12 w-full max-w-7xl overflow-x-hidden">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-8 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4 text-gray-900 font-display text-xl">
             <UtensilsCrossed size={20} className="text-red-600" /> QuickServe
          </div>
          <p className="text-gray-500 text-sm">&copy; 2024. Powered by Campus Cloud Kitchens.</p>
        </div>
      </footer>

      {/* Modals */}
      <CartSheet 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onPaymentStart={() => setIsPaymentOpen(true)}
        setScheduledTime={setPendingScheduleTime}
      />
      
      <PaymentModal 
        isOpen={isPaymentOpen}
        totalAmount={cartTotal}
        onComplete={handlePaymentComplete}
        onCancel={() => setIsPaymentOpen(false)}
      />
    </div>
  );
};