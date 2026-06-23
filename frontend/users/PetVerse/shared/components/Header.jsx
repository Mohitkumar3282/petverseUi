import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Bell, Menu, Search, X, Sparkles } from 'lucide-react';

const Header = ({ onMenuToggle }) => {
  const navigate = useNavigate();
  const { cart, wishlist } = useSelector((state) => state.shop);
  const { appointments } = useSelector((state) => state.doctor);
  const { bookings } = useSelector((state) => state.events);

  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop/list?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  // Mock Notification logs
  const notifications = [
    { id: 1, title: 'Prescription Added', time: '2 hours ago', desc: 'Dr. Ananya added new Otomax drops.' },
    { id: 2, title: 'Autoship Reminder', time: '1 day ago', desc: 'Buddy\'s fresh food will be shipped soon.' },
    { id: 3, title: 'Booking Confirmed', time: '2 days ago', desc: 'Ticket for Pet Birthday Bash is ready.' }
  ];

  return (
    <header className="sticky top-0 bg-white border-b border-pet-border z-40 px-4 py-3 shadow-xs">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo & Menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button onClick={onMenuToggle} className="p-2 rounded-xl hover:bg-pet-cream lg:hidden cursor-pointer">
            <Menu className="w-5 h-5 text-text-dark" />
          </button>
          
          <Link to="/" className="flex items-center gap-1.5 select-none">
            <span className="text-xl">🐾</span>
            <span className="text-base font-black text-text-dark uppercase tracking-wider">
              Pet<span className="text-primary font-black">Verse</span>
            </span>
          </Link>
        </div>

        {/* Global Search Bar */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md items-center relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search healthy kibbles, doctors, dog socials..."
            className="w-full text-xs font-bold text-text-dark pl-9 pr-4 py-2.5 rounded-full border border-pet-border bg-pet-cream focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white"
          />
          <Search className="w-4 h-4 text-text-muted absolute left-3 pointer-events-none" />
        </form>

        {/* Action icons */}
        <div className="flex items-center gap-2 relative">
          <Link
            to="/shop/wishlist"
            className="p-2 rounded-xl hover:bg-pet-cream text-text-muted hover:text-rose-500 transition-colors relative"
            title="My Wishlist"
          >
            <Heart className="w-4.5 h-4.5" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500"></span>
            )}
          </Link>

          <Link
            to="/shop/cart"
            className="p-2 rounded-xl hover:bg-pet-cream text-text-muted hover:text-primary transition-colors relative"
            title="Shopping Cart"
          >
            <ShoppingCart className="w-4.5 h-4.5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#FF5C00] text-white text-[8px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center">
                {cart.reduce((a, b) => a + b.qty, 0)}
              </span>
            )}
          </Link>

          {/* Notifications Trigger */}
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl hover:bg-pet-cream text-text-muted hover:text-primary transition-colors relative cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-orange-500 border border-white"></span>
          </button>

          {/* User profile avatar */}
          <div className="w-8 h-8 rounded-full bg-pet-sky border border-pet-border flex items-center justify-center text-xs font-black text-primary select-none cursor-pointer">
            JD
          </div>

          {/* Notification sliding drawer overlay */}
          {showNotifications && (
            <div className="absolute right-0 top-12 bg-white rounded-2xl border border-pet-border shadow-lg p-4 w-72 space-y-3 z-50">
              <div className="flex justify-between items-center border-b border-pet-border/60 pb-2">
                <h4 className="text-xs font-black text-text-dark flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" /> Notifications
                </h4>
                <button onClick={() => setShowNotifications(false)} className="text-text-muted hover:text-text-dark">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {notifications.map(n => (
                  <div key={n.id} className="text-[10px] p-2 bg-pet-pink/55 rounded-xl border border-pet-border/40 space-y-0.5">
                    <div className="flex justify-between font-black text-text-dark">
                      <span>{n.title}</span>
                      <span className="text-[8px] text-text-muted font-bold">{n.time}</span>
                    </div>
                    <p className="text-text-muted font-medium leading-tight">{n.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
