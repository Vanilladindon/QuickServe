import React, { useState, useEffect, useMemo } from 'react';
import { useOrder } from '../context/OrderContext';
import { X, Clock, ShoppingBag, ArrowRight, CalendarClock, AlertTriangle, Plus, Minus } from 'lucide-react';

interface CartSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentStart: () => void;
  setScheduledTime: (time: number | undefined) => void;
}

export const CartSheet: React.FC<CartSheetProps> = ({ isOpen, onClose, onPaymentStart, setScheduledTime }) => {
  const { cart, addToCart, decrementFromCart, removeFromCart, showNotification } = useOrder();
  const [pickupTime, setPickupTime] = useState('');
  
  const MIN_ORDER_VALUE = 20;

  // Generate time slots for 8 AM to 8 PM (20:00) with 10 min intervals
  const timeSlots = useMemo(() => {
    const slots = [];
    const now = new Date();
    
    // Define operational hours for today
    const startHour = 8;
    const endHour = 20; // 8 PM
    
    const startTime = new Date(now);
    startTime.setHours(startHour, 0, 0, 0);
    
    const endTime = new Date(now);
    endTime.setHours(endHour, 0, 0, 0);

    // If it's already past 8 PM, we might want to show empty or handle tomorrow. 
    // For now, let's just show available slots for today.
    
    let currentTimeSlot = new Date(startTime);

    while (currentTimeSlot <= endTime) {
      // Only add slots that are in the future relative to 'now' + buffer (e.g. 5 mins)
      if (currentTimeSlot > now) {
        const timeString = currentTimeSlot.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        slots.push({
          label: timeString,
          value: currentTimeSlot.getTime()
        });
      }
      // Increment by 10 minutes
      currentTimeSlot = new Date(currentTimeSlot.getTime() + 10 * 60000);
    }
    
    return slots;
  }, [isOpen]); // Regenerate when sheet opens to refresh 'now'

  useEffect(() => {
    if (pickupTime) {
      const selectedSlot = timeSlots.find(s => s.value.toString() === pickupTime);
      if (selectedSlot) {
        showNotification(`Order scheduled for pickup at ${selectedSlot.label}`);
        setScheduledTime(Number(pickupTime));
      }
    }
  }, [pickupTime, showNotification, setScheduledTime, timeSlots]);

  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const isMinOrderMet = total >= MIN_ORDER_VALUE;

  const handleCheckout = () => {
    if (!isMinOrderMet) {
      showNotification(`Minimum order value is ₹${MIN_ORDER_VALUE}`);
      return;
    }
    onPaymentStart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-left">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white z-10">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShoppingBag className="text-red-600" /> Your Tray
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                 <ShoppingBag size={40} className="opacity-50" />
              </div>
              <p className="text-lg font-medium">Your tray is empty.</p>
              <button onClick={onClose} className="mt-4 text-red-600 hover:text-red-700 font-bold hover:underline">Start Ordering</button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 items-center bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 leading-tight">{item.name}</h4>
                  <p className="text-red-600 font-bold text-sm mt-1">₹{item.price.toFixed(0)}</p>
                </div>
                
                {/* Quantity Controls */}
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1 border border-gray-100">
                    <button 
                      onClick={() => decrementFromCart(item.id)}
                      className="p-1 hover:bg-white rounded-md text-gray-600 hover:text-red-600 transition-colors shadow-sm"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => addToCart(item)}
                      className="p-1 hover:bg-white rounded-md text-gray-600 hover:text-green-600 transition-colors shadow-sm"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-gray-400 hover:text-red-500 underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-gray-200 space-y-5 shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.1)] z-10">
            
            {/* Mandatory Schedule Section */}
            <div className={`p-5 rounded-xl border-2 transition-all duration-300 ${pickupTime ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-100'}`}>
              <div className="flex items-center justify-between mb-3">
                <label className="flex items-center gap-2 text-gray-900 font-bold text-sm uppercase tracking-wide">
                  <CalendarClock size={18} className={pickupTime ? "text-green-600" : "text-red-500"} />
                  Select Pickup Time
                </label>
                {pickupTime && <CheckCircleIcon />}
              </div>
              
              <div className="relative">
                <select 
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full bg-white border border-gray-300 text-gray-900 font-bold rounded-lg p-3 pr-10 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-all shadow-sm cursor-pointer appearance-none"
                >
                  <option value="">-- Select Time Slot --</option>
                  {timeSlots.length === 0 ? (
                    <option disabled>No slots available today</option>
                  ) : (
                    timeSlots.map(slot => (
                      <option key={slot.value} value={slot.value}>
                        {slot.label}
                      </option>
                    ))
                  )}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <Clock size={18} className={pickupTime ? "text-green-500 animate-pulse" : "text-gray-400"} />
                </div>
              </div>
              {!pickupTime && (
                <p className="text-xs text-red-500 mt-2 font-medium">
                  * Operational Hours: 08:00 AM - 08:00 PM
                </p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                <span className="text-lg text-gray-500 font-medium">Total</span>
                <span className="text-3xl font-display font-bold text-gray-900">₹{total.toFixed(0)}</span>
              </div>
              {!isMinOrderMet && (
                <div className="flex items-center gap-2 text-amber-600 bg-amber-50 p-3 rounded-lg text-sm font-bold">
                  <AlertTriangle size={16} />
                  Minimum order value is ₹{MIN_ORDER_VALUE}
                </div>
              )}
            </div>

            <button 
              onClick={handleCheckout}
              disabled={!pickupTime || !isMinOrderMet}
              className="w-full py-4 bg-gray-900 hover:bg-red-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-400 transition-all transform active:scale-95"
            >
              {pickupTime ? 'Proceed to Pay' : 'Select Time to Proceed'} <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const CheckCircleIcon = () => (
  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center animate-scale-in">
    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
    </svg>
  </div>
);