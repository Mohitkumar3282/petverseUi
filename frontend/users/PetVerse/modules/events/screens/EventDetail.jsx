import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Check, ArrowRight } from 'lucide-react';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events } = useSelector((state) => state.events);

  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="p-6 text-center space-y-4 max-w-lg mx-auto">
        <h3 className="text-sm font-black text-text-dark">Event Detail Not Found</h3>
        <button
          onClick={() => navigate('/events')}
          className="py-2.5 px-4 bg-primary text-white rounded-xl text-xs font-bold"
        >
          Back to Events
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      {/* Back navigations */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => navigate('/events')}
          className="flex items-center gap-2 text-xs font-bold text-text-muted hover:text-primary transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Gatherings
        </button>
        <span className="text-[10px] text-text-muted font-bold">Event ID: {event.id}</span>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Left Column: Event details */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-pet-border/60 shadow-xs space-y-5">
            <div className="flex gap-4 items-start border-b border-pet-border/30 pb-4">
              <div className="w-16 h-16 rounded-2xl bg-pet-pink border border-pet-border/40 flex items-center justify-center text-4xl shrink-0 select-none">
                {event.image}
              </div>
              <div className="space-y-1">
                <span className="text-xs font-black text-primary uppercase block">
                  {event.category}
                </span>
                <h2 className="text-base font-extrabold text-text-dark leading-snug">
                  {event.name}
                </h2>
                <span className="text-[10px] text-text-muted font-bold block mt-0.5">
                  Rating score: ⭐ {event.rating || '5.0'} / 5.0
                </span>
              </div>
            </div>

            <div className="space-y-4 text-xs font-semibold text-text-muted leading-relaxed">
              <div className="space-y-1">
                <h4 className="text-[10px] text-text-dark font-black uppercase tracking-wider">
                  Description
                </h4>
                <p className="font-medium text-text-muted">{event.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-pet-border/30 pt-4">
                <div className="space-y-1.5">
                  <h4 className="text-[10px] text-text-dark font-black uppercase tracking-wider">
                    Schedules Date & Time
                  </h4>
                  <div className="flex items-center gap-1.5 text-text-dark">
                    <Calendar className="w-4 h-4 text-primary shrink-0" />
                    <span>{event.date} • {event.time}</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-[10px] text-text-dark font-black uppercase tracking-wider">
                    Location Venue
                  </h4>
                  <div className="flex items-start gap-1.5 text-text-dark">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vendors features grid preview */}
          {event.vendors && Object.keys(event.vendors).length > 0 && (
            <div className="bg-white p-6 rounded-3xl border border-pet-border/60 shadow-xs space-y-4">
              <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider border-b border-pet-border/30 pb-3">
                Available Party Vendor Addons (Optional)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-text-muted">
                {Object.entries(event.vendors).map(([key, vendor]) => (
                  <div
                    key={key}
                    className="p-3.5 bg-pet-cream/45 border border-pet-border/25 rounded-2xl flex justify-between items-center"
                  >
                    <div>
                      <span className="text-[9px] uppercase font-black tracking-wider text-orange-600 block">
                        {key}
                      </span>
                      <span className="font-extrabold text-text-dark mt-0.5 block">{vendor.name}</span>
                    </div>
                    <span className="text-xs font-black text-primary shrink-0">₹{vendor.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Checkout Info */}
        <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 shadow-xs space-y-4">
          <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider border-b border-pet-border/60 pb-3">
            Ticket Entry
          </h3>

          <div className="space-y-3.5 text-xs text-text-muted font-bold">
            <div className="flex justify-between items-baseline border-b border-pet-border/30 pb-2">
              <span>Standard Admission</span>
              <span className="text-sm font-black text-text-dark">
                {event.fee === 0 ? 'FREE' : `₹${event.fee}`}
              </span>
            </div>

            <div className="space-y-1.5 text-[9px] leading-relaxed">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-primary shrink-0" /> Includes Doggie Cupcakes
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-primary shrink-0" /> Play Zone Access Enclosed
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate(`/events/booking/${event.id}`)}
            className="w-full py-3 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white hover:from-orange-500 hover:to-[#ff6719] rounded-xl text-xs font-black shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all"
          >
            Book Admission Ticket <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;