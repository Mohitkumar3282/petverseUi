import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Filter } from 'lucide-react';
import EventCard from '../components/EventCard';

const EventList = () => {
  const navigate = useNavigate();
  const { events } = useSelector((state) => state.events);

  const [category, setCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Pet Birthday', 'Training Camp', 'Adoption Event', 'Competition', 'Social Meetup'];

  const filteredEvents = events.filter((evt) => {
    const matchesCategory = category === 'All' || evt.category === category;
    const matchesSearch = evt.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          evt.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header back bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/events')}
            className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">
              GATHERING DIRECTORY
            </span>
            <h2 className="text-xl font-extrabold text-text-dark">Explore Community Gatherings</h2>
          </div>
        </div>

        {/* Global directory search */}
        <div className="w-full sm:max-w-xs relative">
          <input
            type="text"
            placeholder="Search events, locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-pet-border text-xs font-bold text-text-dark rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-3" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Left Filter Side Panel */}
        <div className="bg-white p-5 rounded-3xl border border-pet-border/60 shadow-xs space-y-4">
          <div className="flex items-center gap-1.5 border-b border-pet-border pb-3">
            <Filter className="w-4 h-4 text-primary" />
            <h3 className="text-xs font-black uppercase text-text-dark">Event Departments</h3>
          </div>

          <div className="space-y-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`w-full text-left py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  category === cat
                    ? 'bg-pet-accent text-primary'
                    : 'hover:bg-pet-cream text-text-dark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Right Event Grid Catalog */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex justify-between items-baseline text-xs text-text-muted font-bold">
            <span>Found {filteredEvents.length} events</span>
            <span>Always check guidelines before bringing pets</span>
          </div>

          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredEvents.map((evt) => (
                <EventCard key={evt.id} event={evt} />
              ))}
            </div>
          ) : (
            <div className="py-16 bg-white rounded-3xl border border-pet-border/60 text-center space-y-4 shadow-xs">
              <span className="text-4xl block">🎪</span>
              <div>
                <h4 className="text-xs font-black text-text-dark">No Events Match Filter Queries</h4>
                <p className="text-[10px] text-text-muted mt-1 font-medium">
                  Try checking different categories or modifying the search keyword.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventList;