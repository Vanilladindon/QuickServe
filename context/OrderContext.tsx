import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Order, MenuItem, CartItem, OrderStatus, UserProfile } from '../types';
import { INITIAL_USER } from '../constants';

interface OrderContextType {
  orders: Order[];
  cart: CartItem[];
  user: UserProfile;
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  decrementFromCart: (itemId: string) => void;
  clearCart: () => void;
  placeOrder: (scheduledTime?: number) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  toggleFavorite: (itemId: string) => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  activeView: 'CUSTOMER' | 'PARTNER' | 'WISHLIST' | 'PROFILE';
  setActiveView: (view: 'CUSTOMER' | 'PARTNER' | 'WISHLIST' | 'PROFILE') => void;
  activeRestaurantId: string | null;
  setActiveRestaurantId: (id: string | null) => void;
  notification: string | null;
  showNotification: (msg: string) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [activeView, setActiveView] = useState<'CUSTOMER' | 'PARTNER' | 'WISHLIST' | 'PROFILE'>('CUSTOMER');
  const [activeRestaurantId, setActiveRestaurantId] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const addToCart = (item: MenuItem) => {
    // If cart has items from another restaurant, warn or clear
    if (cart.length > 0 && cart[0].restaurantId !== item.restaurantId) {
       const confirmSwitch = window.confirm("Start a new order? Your cart contains items from another restaurant.");
       if (confirmSwitch) {
         setCart([{ ...item, quantity: 1 }]);
         setActiveRestaurantId(item.restaurantId);
         showNotification(`Started new order at ${item.restaurantId === 'r1' ? 'CCD' : item.restaurantId === 'r2' ? 'Bablu Cafe' : 'Cafeteria'}`);
       }
       return;
    }

    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    
    // Automatically switch context if adding from wishlist
    if (!activeRestaurantId) {
        setActiveRestaurantId(item.restaurantId);
    }
    
    showNotification(`${item.name} added to tray!`);
  };

  const decrementFromCart = (itemId: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      // If quantity is 1, remove it
      return prev.filter(i => i.id !== itemId);
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const clearCart = () => setCart([]);

  const placeOrder = (scheduledTime?: number) => {
    if (cart.length === 0) return;
    
    // Ensure scheduleTime is present for strict scheduling, though UI blocks it
    const finalScheduleTime = scheduledTime || (Date.now() + 1800000); // Fallback 30 min if not passed (should be passed)

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const restaurantId = cart[0].restaurantId;

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      restaurantId,
      customerName: user.name,
      items: [...cart],
      totalAmount,
      status: OrderStatus.PENDING,
      createdAt: Date.now(),
      scheduledFor: finalScheduleTime,
      isPreOrder: true // Always true for strict scheduling
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    showNotification("Order placed successfully!");
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const toggleFavorite = (itemId: string) => {
    setUser(prev => {
      const isFav = prev.favorites.includes(itemId);
      const newFavs = isFav 
          ? prev.favorites.filter(id => id !== itemId)
          : [...prev.favorites, itemId];
      
      if (!isFav) showNotification("Added to Favorites");
      else showNotification("Removed from Favorites");

      return { ...prev, favorites: newFavs };
    });
  };

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...profile }));
    showNotification("Profile updated successfully!");
  };

  return (
    <OrderContext.Provider value={{
      orders,
      cart,
      user,
      addToCart,
      removeFromCart,
      decrementFromCart,
      clearCart,
      placeOrder,
      updateOrderStatus,
      toggleFavorite,
      updateUserProfile,
      activeView,
      setActiveView,
      activeRestaurantId,
      setActiveRestaurantId,
      notification,
      showNotification
    }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrder must be used within OrderProvider');
  return context;
};