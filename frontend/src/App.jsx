import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Shared Layout
import Header from '../users/PetVerse/shared/components/Header';
import Sidebar from '../users/PetVerse/shared/components/Sidebar';

// Meals Module
import Dashboard from '../users/PetVerse/modules/meals/screens/Dashboard';
import FreeTrial from '../users/PetVerse/modules/meals/screens/FreeTrial';
import Plans from '../users/PetVerse/modules/meals/screens/Plans';
import ConfigureMeal from '../users/PetVerse/modules/meals/screens/ConfigureMeal';
import Preferences from '../users/PetVerse/modules/meals/screens/Preferences';
import ManageSubscription from '../users/PetVerse/modules/meals/screens/ManageSubscription';
import Tracking from '../users/PetVerse/modules/meals/screens/Tracking';
import History from '../users/PetVerse/modules/meals/screens/History';
import Feedback from '../users/PetVerse/modules/meals/screens/Feedback';

// Shop Module
import ShopDashboard from '../users/PetVerse/modules/shop/screens/ShopDashboard';
import ProductList from '../users/PetVerse/modules/shop/screens/ProductList';
import ProductDetail from '../users/PetVerse/modules/shop/screens/ProductDetail';
import Cart from '../users/PetVerse/modules/shop/screens/Cart';
import Wishlist from '../users/PetVerse/modules/shop/screens/Wishlist';
import Checkout from '../users/PetVerse/modules/shop/screens/Checkout';
import Success from '../users/PetVerse/modules/shop/screens/Success';
import TrackOrder from '../users/PetVerse/modules/shop/screens/TrackOrder';
import Returns from '../users/PetVerse/modules/shop/screens/Returns';

// Doctor Module
import VetDiscovery from '../users/PetVerse/modules/doctor/screens/VetDiscovery';
import VetList from '../users/PetVerse/modules/doctor/screens/VetList';
import VetProfile from '../users/PetVerse/modules/doctor/screens/VetProfile';
import VideoConsult from '../users/PetVerse/modules/doctor/screens/VideoConsult';
import HistoryRecords from '../users/PetVerse/modules/doctor/screens/HistoryRecords';
import VaccinationTracker from '../users/PetVerse/modules/doctor/screens/VaccinationTracker';
import EmergencyPanel from '../users/PetVerse/modules/doctor/screens/EmergencyPanel';

// Events Module
import EventDiscovery from '../users/PetVerse/modules/events/screens/EventDiscovery';
import EventList from '../users/PetVerse/modules/events/screens/EventList';
import EventDetail from '../users/PetVerse/modules/events/screens/EventDetail';
import EventBooking from '../users/PetVerse/modules/events/screens/EventBooking';
import TicketWallet from '../users/PetVerse/modules/events/screens/TicketWallet';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-pet-cream">
        {/* Header Nav */}
        <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        
        {/* Layout Grid */}
        <div className="flex flex-1 relative items-stretch">
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          
          <main className="flex-1 w-full overflow-y-auto">
            <Routes>
              {/* Meals Module */}
              <Route path="/" element={<Dashboard />} />
              <Route path="/free-trial" element={<FreeTrial />} />
              <Route path="/plans" element={<Plans />} />
              <Route path="/configure" element={<ConfigureMeal />} />
              <Route path="/preferences" element={<Preferences />} />
              <Route path="/manage" element={<ManageSubscription />} />
              <Route path="/track" element={<Tracking />} />
              <Route path="/history" element={<History />} />
              <Route path="/feedback/:deliveryId" element={<Feedback />} />

              {/* Shop Module */}
              <Route path="/shop" element={<ShopDashboard />} />
              <Route path="/shop/list" element={<ProductList />} />
              <Route path="/shop/product/:id" element={<ProductDetail />} />
              <Route path="/shop/cart" element={<Cart />} />
              <Route path="/shop/wishlist" element={<Wishlist />} />
              <Route path="/shop/checkout" element={<Checkout />} />
              <Route path="/shop/success" element={<Success />} />
              <Route path="/shop/track/:id" element={<TrackOrder />} />
              <Route path="/shop/returns" element={<Returns />} />

              {/* Doctor Module */}
              <Route path="/doctor" element={<VetDiscovery />} />
              <Route path="/doctor/list" element={<VetList />} />
              <Route path="/doctor/profile/:id" element={<VetProfile />} />
              <Route path="/doctor/video" element={<VideoConsult />} />
              <Route path="/doctor/records" element={<HistoryRecords />} />
              <Route path="/doctor/records/vaccines/manage" element={<VaccinationTracker />} />
              <Route path="/doctor/emergency" element={<EmergencyPanel />} />

              {/* Events Module */}
              <Route path="/events" element={<EventDiscovery />} />
              <Route path="/events/list" element={<EventList />} />
              <Route path="/events/detail/:id" element={<EventDetail />} />
              <Route path="/events/booking/:id" element={<EventBooking />} />
              <Route path="/events/tickets" element={<TicketWallet />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
