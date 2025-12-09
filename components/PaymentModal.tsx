import React, { useState, useEffect } from 'react';
import { CheckCircle, Smartphone, CreditCard, Loader2 } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  totalAmount: number;
  onComplete: () => void;
  onCancel: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, totalAmount, onComplete, onCancel }) => {
  const [status, setStatus] = useState<'SELECT' | 'PROCESSING' | 'SUCCESS'>('SELECT');

  useEffect(() => {
    if (isOpen) setStatus('SELECT');
  }, [isOpen]);

  const handlePayment = () => {
    setStatus('PROCESSING');
    setTimeout(() => {
      setStatus('SUCCESS');
      setTimeout(() => {
        onComplete();
      }, 1500);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" onClick={status === 'SELECT' ? onCancel : undefined} />
      
      <div className="relative bg-white rounded-3xl w-full max-w-sm p-8 shadow-2xl overflow-hidden animate-scale-in">
        {/* Decorative background blob */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-red-100 rounded-full blur-3xl pointer-events-none" />

        {status === 'SELECT' && (
          <div className="space-y-6 relative z-10">
            <div className="text-center">
               <h3 className="text-2xl font-bold text-gray-900 mb-1">Payment Method</h3>
               <p className="text-gray-500">Amount to pay: <span className="text-gray-900 font-bold text-lg">₹{totalAmount.toFixed(0)}</span></p>
            </div>
            
            <div className="space-y-3">
              <button onClick={handlePayment} className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-white hover:shadow-lg hover:shadow-green-100 hover:border-green-200 rounded-2xl border border-gray-100 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-100 rounded-xl text-green-600 group-hover:bg-green-500 group-hover:text-white transition-colors">
                    <Smartphone size={24} />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-900">UPI</div>
                    <div className="text-xs text-gray-500">GooglePay, PhonePe</div>
                  </div>
                </div>
              </button>

              <button onClick={handlePayment} className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-white hover:shadow-lg hover:shadow-blue-100 hover:border-blue-200 rounded-2xl border border-gray-100 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 rounded-xl text-blue-600 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <CreditCard size={24} />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-900">Card</div>
                    <div className="text-xs text-gray-500">Credit or Debit</div>
                  </div>
                </div>
              </button>
            </div>

            <button onClick={onCancel} className="w-full py-2 text-gray-400 hover:text-gray-600 font-medium text-sm">Cancel Transaction</button>
          </div>
        )}

        {status === 'PROCESSING' && (
          <div className="flex flex-col items-center justify-center py-8 space-y-6 relative z-10">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-red-100 border-t-red-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                 <Loader2 size={24} className="text-red-600 animate-pulse" />
              </div>
            </div>
            <div className="text-center">
               <p className="text-xl text-gray-900 font-bold">Processing...</p>
               <p className="text-sm text-gray-500 mt-1">Securely connecting to payment gateway.</p>
            </div>
          </div>
        )}

        {status === 'SUCCESS' && (
          <div className="flex flex-col items-center justify-center py-6 space-y-4 animate-scale-in relative z-10">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-200 animate-bounce-short">
              <CheckCircle size={40} className="text-white" />
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900">Order Placed!</h3>
              <p className="text-gray-500 mt-1">Your food is being prepared.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};