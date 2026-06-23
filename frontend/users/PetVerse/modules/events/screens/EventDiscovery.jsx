import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';
import EventCard from '../components/EventCard';

const EventDiscovery = () => {
  const navigate = useNavigate();
  const { events, bookings } = useSelector((state) => state.events);

  const [categoryFilter, setCategoryFilter] = useState('All');

  const categories = [
    { name: 'All', icon: '🐾' },
    { name: 'Pet Birthday', icon: '🎂' },
    { name: 'Training Camp', icon: '🦮' },
    { name: 'Adoption Event', icon: '❤️' },
    { name: 'Competition', icon: '🏆' },
    { name: 'Social Meetup', icon: '🐕' }
  ];

  // Filter events matching selected department
  const filteredEvents = categoryFilter === 'All'
    ? events
    : events.filter((e) => e.category === categoryFilter);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Visual Promo Banner */}
      <div className="bg-primary/95 text-white rounded-3xl p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-md border border-teal-700">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="space-y-4 max-w-xl text-center md:text-left z-10">
          <span className="bg-orange-500 text-white text-[9px] font-black tracking-widest px-3 py-1 rounded-full uppercase">
            PET EVENTS & PARTY PLANNER
          </span>
          <h2 className="text-xl md:text-3xl font-black leading-tight">
            Plan The Ultimate Birthday Bash or Agility Paw-ty for Buddy!
          </h2>
          <p className="text-xs text-teal-50 font-medium">
            Book professional event venues, custom grain-free cakes, decorations, pet photographers, and dog spas directly under our unified planner.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-[10px] font-bold text-teal-100">
            <span>✓ Verified Party Vendors</span>
            <span>✓ Safe Enclosed Playgrounds</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 z-10 min-w-[200px]">
          <button
            onClick={() => navigate('/events/list')}
            className="w-full py-3.5 px-6 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white hover:from-orange-500 hover:to-[#ff6b18] rounded-xl text-xs font-black shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-300"
          >
            Explore Events <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-[9px] text-teal-100 font-bold uppercase tracking-wider">
            ★ Active Bookings: {bookings.length}
          </span>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Side: Events List & Categories */}
        <div className="lg:col-span-2 space-y-6">
          {/* Category Filter list tag bar */}
          <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
            {categories.map((cat) => {
              const isSelected = categoryFilter === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => setCategoryFilter(cat.name)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-black whitespace-nowrap border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-white border-primary shadow-xs scale-102'
                      : 'bg-white text-text-dark border-pet-border hover:border-text-muted hover:bg-pet-sky/20'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Events Grid layout */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold tracking-tight text-text-dark uppercase">
              {categoryFilter === 'All' ? 'Upcoming Meetups' : `${categoryFilter} Gatherings`}
            </h3>

            {filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredEvents.map((evt) => (
                  <EventCard key={evt.id} event={evt} />
                ))}
              </div>
            ) : (
              <div className="py-12 bg-white rounded-3xl border border-pet-border/60 text-center text-xs text-text-muted font-bold shadow-xs">
                No events listed under this category currently.
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Ticket Wallet Widget */}
        <div className="space-y-6 bg-white p-5 rounded-3xl border border-pet-border/60 shadow-xs">
          <div className="flex justify-between items-center border-b border-pet-border/30 pb-3">
            <h4 className="text-xs font-black text-text-dark uppercase tracking-wider">
              My Tickets Wallet
            </h4>
            <button
              onClick={() => navigate('/events/tickets')}
              className="text-[10px] font-black text-primary hover:underline"
            >
              View Wallet
            </button>
          </div>

          {bookings.length > 0 ? (
            <div className="space-y-3.5">
              {bookings.slice(0, 2).map((bkg) => (
                <div
                  key={bkg.id}
                  className="bg-pet-pink/40 p-4 rounded-2xl border border-pet-border/35 space-y-2 text-xs"
                >
                  <div className="flex justify-between font-bold text-text-dark border-b border-pet-border/20 pb-2">
                    <span className="truncate max-w-[130px] font-black">🎉 {bkg.event.name}</span>
                    <span className="text-[8px] font-black text-orange-600 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-full uppercase">
                      {bkg.status}
                    </span>
                  </div>
                  <div className="flex justify-between text-[9px] text-text-muted font-bold">
                    <span>📅 {bkg.date}</span>
                    <span>⏰ {bkg.timeSlot}</span>
                  </div>
                  <button
                    onClick={() => navigate('/events/tickets')}
                    className="w-full py-1.5 mt-2 bg-white border border-pet-border/60 hover:bg-pet-sky hover:text-primary rounded-xl text-[9px] font-black transition-colors"
                  >
                    View QR Admission Code
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-xs text-text-muted font-bold">
              Your ticket wallet is empty.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDiscovery;