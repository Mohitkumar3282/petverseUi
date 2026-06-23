import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import RatingStars from '../../../shared/components/RatingStars';

const EventCard = ({ event }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/events/detail/${event.id}`)}
      className="bg-pet-pink rounded-3xl p-5 border border-pet-border/60 hover:border-text-muted hover:shadow-xs transition-all duration-300 flex flex-col justify-between cursor-pointer group h-[340px]"
    >
      <div className="space-y-4">
        {/* Event Identity Header */}
        <div className="flex gap-3.5 items-start">
          <div className="w-12 h-12 rounded-2xl bg-white border border-pet-border/30 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform select-none shadow-xs">
            {event.image}
          </div>
          <div>
            <span className="text-[9px] uppercase font-black tracking-wider text-primary">
              {event.category}
            </span>
            <h4 className="text-xs font-black text-text-dark leading-snug line-clamp-2 min-h-[32px] mt-0.5">
              {event.name}
            </h4>
          </div>
        </div>

        {/* Date and Location details */}
        <div className="space-y-1.5 text-[10px] text-text-muted font-bold">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>{event.date} • {event.time}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="truncate max-w-[200px]">{event.location}</span>
          </div>
        </div>

        <p className="text-[10px] text-text-muted font-medium leading-relaxed line-clamp-2">
          {event.description}
        </p>
      </div>

      {/* Footer details (price, rating, booking button) */}
      <div className="flex items-center justify-between pt-3 border-t border-pet-border/30">
        <div>
          <span className="text-[8px] text-text-muted block font-semibold">ADMISSION</span>
          <span className="text-xs font-black text-text-dark">
            {event.fee === 0 ? <span className="text-emerald-600">FREE</span> : `₹${event.fee}`}
          </span>
        </div>

        <button className="py-2 px-3.5 bg-primary group-hover:bg-primary-dark text-white rounded-xl text-[9px] font-black flex items-center gap-1 transition-all cursor-pointer shadow-xs">
          Join Event <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default EventCard;