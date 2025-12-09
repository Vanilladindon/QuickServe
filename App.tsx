import React from 'react';
import { OrderProvider, useOrder } from './context/OrderContext';
import { Layout } from './components/Layout';
import { CustomerView } from './components/CustomerView';
import { PartnerView } from './components/PartnerView';
import { WishlistView } from './components/WishlistView';
import { ProfileView } from './components/ProfileView';

const AppContent: React.FC = () => {
  const { activeView } = useOrder();

  const renderView = () => {
    switch (activeView) {
      case 'PARTNER': return <PartnerView />;
      case 'WISHLIST': return <WishlistView />;
      case 'PROFILE': return <ProfileView />;
      case 'CUSTOMER':
      default: return <CustomerView />;
    }
  };

  return (
    <Layout>
      {renderView()}
    </Layout>
  );
};

export default function App() {
  return (
    <OrderProvider>
      <AppContent />
    </OrderProvider>
  );
}
