import React, { useMemo, useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { OrderStatus, Order } from '../types';
import { RESTAURANTS } from '../constants';
import { Clock, CheckCircle, ChefHat, Package, AlertCircle, Lock, LogIn } from 'lucide-react';

export const PartnerView: React.FC = () => {
  const { orders, updateOrderStatus } = useOrder();
  
  // Login State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginRestaurantId, setLoginRestaurantId] = useState<string>(RESTAURANTS[0].id);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length > 0) { // Simple check for demo
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid credentials');
    }
  };

  // Group orders by status for a Kanban-like feel, simplified to a list for now
  const filteredOrders = useMemo(() => orders.filter(o => o.restaurantId === loginRestaurantId), [orders, loginRestaurantId]);
  
  const activeOrders = useMemo(() => filteredOrders.filter(o => o.status !== OrderStatus.COMPLETED && o.status !== OrderStatus.CANCELLED), [filteredOrders]);
  const pastOrders = useMemo(() => filteredOrders.filter(o => o.status === OrderStatus.COMPLETED || o.status === OrderStatus.CANCELLED), [filteredOrders]);

  const activeRestaurant = RESTAURANTS.find(r => r.id === loginRestaurantId);

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return 'bg-amber-50 text-amber-700 border-amber-200';
      case OrderStatus.ACCEPTED: return 'bg-blue-50 text-blue-700 border-blue-200';
      case OrderStatus.PREPARING: return 'bg-purple-50 text-purple-700 border-purple-200';
      case OrderStatus.READY: return 'bg-green-50 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-500 border-gray-200';
    }
  };

  const formatTime = (ts: number) => new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const OrderCard: React.FC<{ order: Order }> = ({ order }) => (
    <div className={`p-5 rounded-xl border bg-white mb-4 shadow-sm hover:shadow-md transition-shadow ${getStatusColor(order.status).replace('bg-', 'border-l-4 border-')}`}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-bold text-gray-900 text-lg">#{order.id}</h4> 
          <span className="text-sm font-medium text-gray-500">{order.customerName}</span>
          
          <div className="flex items-center gap-2 mt-2">
             {order.isPreOrder ? (
               <span className="px-2 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200 flex items-center gap-1">
                 <Clock size={12} /> Scheduled: {formatTime(order.scheduledFor)}
               </span>
             ) : (
                <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-bold border border-gray-200">
                  ASAP
                </span>
             )}
          </div>
        </div>
        <div className="text-right">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${getStatusColor(order.status)}`}>
            {order.status}
          </span>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-3 mb-4 space-y-2 text-sm">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex justify-between text-gray-700">
            <span><span className="font-bold">{item.quantity}x</span> {item.name}</span>
            <span>₹{(item.price * item.quantity).toFixed(0)}</span>
          </div>
        ))}
        <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-900 mt-2">
          <span>Total</span>
          <span>₹{order.totalAmount.toFixed(0)}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {order.status === OrderStatus.PENDING && (
          <>
            <button 
              onClick={() => updateOrderStatus(order.id, OrderStatus.CANCELLED)}
              className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-sm font-bold transition-colors border border-red-200"
            >
              Reject
            </button>
            <button 
              onClick={() => updateOrderStatus(order.id, OrderStatus.ACCEPTED)}
              className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg text-sm font-bold transition-colors shadow-lg"
            >
              Accept
            </button>
          </>
        )}
        
        {order.status === OrderStatus.ACCEPTED && (
          <button 
            onClick={() => updateOrderStatus(order.id, OrderStatus.PREPARING)}
            className="col-span-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-md"
          >
            <ChefHat size={16} /> Start Preparing
          </button>
        )}

        {order.status === OrderStatus.PREPARING && (
           <button 
             onClick={() => updateOrderStatus(order.id, OrderStatus.READY)}
             className="col-span-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-md"
           >
             <Package size={16} /> Mark Ready
           </button>
        )}

        {order.status === OrderStatus.READY && (
           <button 
             onClick={() => updateOrderStatus(order.id, OrderStatus.COMPLETED)}
             className="col-span-2 px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors"
           >
             <CheckCircle size={16} /> Complete Order
           </button>
        )}
      </div>
    </div>
  );

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-3xl shadow-xl border border-gray-100 text-center animate-scale-in">
        <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-gray-200">
           <Lock className="text-white" size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Partner Login</h2>
        <p className="text-gray-500 mb-8">Access your kitchen dashboard.</p>
        
        <form onSubmit={handleLogin} className="space-y-4 text-left">
           <div>
             <label className="text-sm font-bold text-gray-700 ml-1">Select Kitchen</label>
             <select 
               value={loginRestaurantId}
               onChange={(e) => setLoginRestaurantId(e.target.value)}
               className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all mt-1"
             >
               {RESTAURANTS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
             </select>
           </div>
           
           <div>
             <label className="text-sm font-bold text-gray-700 ml-1">Password</label>
             <input 
               type="password"
               value={password}
               onChange={(e) => setPassword(e.target.value)}
               placeholder="Enter password"
               className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all mt-1"
             />
           </div>

           {error && <p className="text-red-500 text-sm text-center font-bold">{error}</p>}

           <button 
             type="submit"
             className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg shadow-red-200 transition-all flex items-center justify-center gap-2"
           >
             <LogIn size={20} /> Login
           </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-gray-200 pb-6">
        <div>
          <h2 className="text-3xl font-display font-bold text-gray-900">{activeRestaurant?.name}</h2>
          <p className="text-gray-500">Kitchen Dashboard &bull; {activeRestaurant?.location}</p>
        </div>
        
        <button 
           onClick={() => setIsLoggedIn(false)}
           className="text-sm font-bold text-red-600 hover:text-red-700 bg-red-50 px-4 py-2 rounded-lg"
        >
           Logout
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <AlertCircle className="text-red-500" /> Active Queue
            <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs">{activeOrders.length}</span>
          </h3>
          <div className="space-y-4">
            {activeOrders.length === 0 ? (
              <div className="p-12 text-center text-gray-400 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl">
                No active orders at the moment.
              </div>
            ) : (
              activeOrders.map(order => <OrderCard key={order.id} order={order} />)
            )}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4 opacity-70">Completed Orders</h3>
          <div className="space-y-3 opacity-80">
             {pastOrders.length === 0 ? (
                <div className="p-12 text-center text-gray-400 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl">
                  History is empty.
                </div>
             ) : (
               pastOrders.slice(0, 5).map(order => (
                 <div key={order.id} className="p-4 bg-white border border-gray-100 rounded-xl flex justify-between items-center shadow-sm">
                    <div>
                      <span className="text-sm font-mono font-bold text-gray-600 block">#{order.id}</span>
                      <span className="text-xs text-gray-400">{formatTime(order.createdAt)}</span>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${order.status === 'COMPLETED' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      {order.status}
                    </span>
                 </div>
               ))
             )}
          </div>
        </div>
      </div>
    </div>
  );
};