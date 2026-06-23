import React from 'react';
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
