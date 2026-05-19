import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Marketplace } from './Marketplace';
import { MyOrders } from './MyOrders';
import { Favorites } from './Favorites';
import { MyProfile } from './MyProfile';
import { EWallet } from './EWallet';
import { SellerProfile } from './SellerProfile';

interface DashboardProps {
  userName: string;
  userType: 'buyer' | 'seller';
  onLogout: () => void;
}

export function Dashboard({ userName, userType, onLogout }: DashboardProps) {
  const [activeView, setActiveView] = useState<'marketplace' | 'orders' | 'favorites' | 'profile' | 'wallet' | 'sellerProfile'>('marketplace');

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView}
        onLogout={onLogout}
        userType={userType}
      />
      
      <div className="flex-1">
        {activeView === 'marketplace' && <Marketplace userName={userName} userType={userType} />}
        {activeView === 'orders' && <MyOrders userType={userType} />}
        {activeView === 'favorites' && <Favorites />}
        {activeView === 'profile' && <MyProfile userName={userName} userType={userType} />}
        {activeView === 'wallet' && <EWallet />}
        {activeView === 'sellerProfile' && <SellerProfile />}
      </div>
    </div>
  );
}