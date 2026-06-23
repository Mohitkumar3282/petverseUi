import os

comp_dir = r"c:\Users\SYSTEMS\Documents\GitHub\petverseUi\frontend\users\PetVerse\shared\components"
os.makedirs(comp_dir, exist_ok=True)

# 1. RatingStars.jsx
rating_stars_code = """import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ rating, size = 'sm', max = 5 }) => {
  const stars = [];
  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };
  const currentSizeClass = sizeClasses[size] || sizeClasses.sm;

  for (let i = 1; i <= max; i++) {
    if (i <= rating) {
      stars.push(<Star key={i} className={`${currentSizeClass} text-amber-400 fill-amber-400`} />);
    } else if (i - 0.5 <= rating) {
      stars.push(
        <div key={i} className="relative inline-block">
          <Star className={`${currentSizeClass} text-gray-200 fill-gray-200`} />
          <div className="absolute top-0 left-0 overflow-hidden w-1/2">
            <Star className={`${currentSizeClass} text-amber-400 fill-amber-400`} />
          </div>
        </div>
      );
    } else {
      stars.push(<Star key={i} className={`${currentSizeClass} text-gray-200 fill-gray-200`} />);
    }
  }

  return <div className="flex items-center gap-0.5">{stars}</div>;
};

export default RatingStars;
"""

# 2. StatusBadge.jsx
status_badge_code = """import React from 'react';

const StatusBadge = ({ status }) => {
  const getBadgeStyle = (state) => {
    switch (state.toLowerCase()) {
      case 'active':
      case 'confirmed':
      case 'delivered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'paused':
      case 'processing':
      case 'pending':
      case 'in transit':
      case 'shipped':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'cancelled':
      case 'failed':
      case 'returned':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <span className={`px-2.5 py-1 text-[10px] font-black tracking-wider uppercase rounded-full border ${getBadgeStyle(status)}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
"""

# 3. EmptyState.jsx
empty_state_code = """import React from 'react';
import { HelpCircle, ShoppingBag, Calendar, Video, RefreshCw } from 'lucide-react';

const EmptyState = ({ type, title, description, actionText, onAction }) => {
  const getIcon = () => {
    switch (type) {
      case 'cart':
        return <ShoppingBag className="w-10 h-10 text-primary" />;
      case 'calendar':
      case 'appointments':
        return <Calendar className="w-10 h-10 text-primary" />;
      case 'video':
        return <Video className="w-10 h-10 text-primary" />;
      case 'returns':
      case 'refunds':
        return <RefreshCw className="w-10 h-10 text-primary" />;
      default:
        return <HelpCircle className="w-10 h-10 text-primary" />;
    }
  };

  return (
    <div className="bg-pet-pink rounded-3xl p-8 border border-pet-border/60 text-center flex flex-col items-center justify-center space-y-4 max-w-lg mx-auto shadow-xs">
      <div className="w-16 h-16 rounded-full bg-white border border-pet-border/50 flex items-center justify-center shadow-xs">
        {getIcon()}
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-black text-text-dark">{title}</h3>
        <p className="text-[11px] text-text-muted leading-relaxed font-semibold max-w-sm mx-auto">
          {description}
        </p>
      </div>
      {actionText && (
        <button
          onClick={onAction}
          className="px-5 py-2.5 bg-primary text-white text-[10px] font-black rounded-xl hover:bg-primary-dark shadow-sm transition-all cursor-pointer"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
"""

# 4. Header.jsx
header_code = """import React, { useState } from 'react';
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
    { id: 2, title: 'Autoship Reminder', time: '1 day ago', desc: 'Buddy\\'s fresh food will be shipped soon.' },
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
"""

# 5. Sidebar.jsx
sidebar_code = """import React from 'react';
import { NavLink } from 'react-router-dom';
import { Calendar, ShoppingBag, Video, Ticket, ShieldCheck, Phone, Heart } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { path: '/', label: 'Meal Subscription', icon: <Calendar className="w-4 h-4" /> },
    { path: '/shop', label: 'Chewy Shop', icon: <ShoppingBag className="w-4 h-4" /> },
    { path: '/doctor', label: 'Veterinary Doctors', icon: <Video className="w-4 h-4" /> },
    { path: '/events', label: 'Ecosystem Events', icon: <Ticket className="w-4 h-4" /> }
  ];

  return (
    <>
      {/* Mobile background overlay */}
      {isOpen && (
        <div onClick={onClose} className="fixed inset-0 bg-black/30 z-30 lg:hidden" />
      )}

      <aside className={`fixed lg:sticky top-[57px] left-0 bottom-0 w-64 bg-white border-r border-pet-border p-5 flex flex-col justify-between shrink-0 z-35 transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="space-y-6">
          <span className="text-[9px] font-black text-text-muted uppercase tracking-widest block">Main Menu</span>
          
          <nav className="space-y-1.5">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-black transition-all ${
                  isActive
                    ? 'bg-pet-pink text-primary border border-pet-border/60 shadow-xs scale-102'
                    : 'text-text-muted hover:text-text-dark hover:bg-pet-cream'
                }`}
              >
                <span className="text-primary">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* 24/7 Hotline Footer block */}
        <div className="bg-pet-pink rounded-3xl p-4 border border-pet-border/60 space-y-3 shadow-xs">
          <div className="flex items-center gap-1.5 text-[#FF5C00] font-black text-[9px] uppercase tracking-wide">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF5C00] fill-current animate-pulse" /> Chewy Care Line
          </div>
          <div>
            <h5 className="text-[10px] font-black text-text-dark">24/7 Veterinary Hotline</h5>
            <p className="text-[9px] text-text-muted mt-0.5 font-medium leading-relaxed">
              Consult verified veterinary dietitians instantly about ingredients or food allergies.
            </p>
          </div>
          <a
            href="tel:18007382439"
            className="w-full py-2 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white rounded-xl text-[9px] font-extrabold flex items-center justify-center gap-1 shadow-sm hover:from-orange-500 hover:to-[#ff6719] transition-all text-center"
          >
            <Phone className="w-3 h-3 fill-current" /> Call: 1-800-PETVERSE
          </a>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
"""

with open(os.path.join(comp_dir, "RatingStars.jsx"), "w", encoding="utf-8") as f:
    f.write(rating_stars_code)
with open(os.path.join(comp_dir, "StatusBadge.jsx"), "w", encoding="utf-8") as f:
    f.write(status_badge_code)
with open(os.path.join(comp_dir, "EmptyState.jsx"), "w", encoding="utf-8") as f:
    f.write(empty_state_code)
with open(os.path.join(comp_dir, "Header.jsx"), "w", encoding="utf-8") as f:
    f.write(header_code)
with open(os.path.join(comp_dir, "Sidebar.jsx"), "w", encoding="utf-8") as f:
    f.write(sidebar_code)

print("Shared components written successfully.")
