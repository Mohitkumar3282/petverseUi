import React from 'react';
import { Calendar, MapPin, CheckCircle } from 'lucide-react';
import StatusBadge from '../../../shared/components/StatusBadge';

const TicketWalletCard = ({ booking, onCancel }) => {
  return (
    <div className="bg-pet-pink rounded-3xl p-5 border border-pet-border/60 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
      {/* Visual ticket strip lines */}
      <div className="hidden md:block absolute top-0 bottom-0 left-2/3 border-l-2 border-dashed border-pet-border/80 pointer-events-none"></div>

      {/* Ticket Details */}
      <div className="space-y-4 flex-1 w-full">
        <div className="flex justify-between items-start border-b border-pet-border/40 pb-2.5">
          <div className="space-y-0.5">
            <span className="text-[9px] text-text-muted font-bold block uppercase">
              TICKET CONFIRMED • ID: {booking.id}
            </span>
            <h4 className="text-xs font-black text-text-dark">{booking.event.name}</h4>
          </div>
          <StatusBadge status={booking.status} />
        </div>

        <div className="grid grid-cols-2 gap-3 text-[10px] font-bold text-text-muted">
          <div>
            <span>Schedules Date:</span>
            <span className="block font-black text-text-dark mt-0.5">{booking.date}</span>
          </div>
          <div>
            <span>Timing Slot:</span>
            <span className="block font-black text-text-dark mt-0.5">{booking.timeSlot}</span>
          </div>
          <div className="col-span-2">
            <span>Location:</span>
            <span className="block font-black text-text-dark mt-0.5 flex items-center gap-0.5">
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" /> {booking.event.location}
            </span>
          </div>
        </div>

        {/* Addon details tags list */}
        {booking.addons && booking.addons.length > 0 && (
          <div className="space-y-1 pt-1.5 border-t border-pet-border/25">
            <span className="text-[8px] text-text-muted font-bold block uppercase tracking-wider">
              Add-ons Reserved:
            </span>
            <div className="flex flex-wrap gap-1">
              {booking.addons.map((add) => (
                <span
                  key={add}
                  className="px-2 py-0.5 bg-orange-50 border border-orange-200 text-[8px] font-extrabold text-orange-700 rounded-md uppercase"
                >
                  ✨ {add}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Ticket QR Code Section */}
      <div className="flex flex-col items-center justify-center text-center p-4 bg-white rounded-2xl border border-pet-border/50 shrink-0 w-40 h-40 relative">
        <div className="w-24 h-24 bg-pet-cream border border-pet-border/40 p-1 rounded-xl flex items-center justify-center select-none">
          {/* Simple simulated pixel grid for QR code */}
          <div className="grid grid-cols-5 gap-1.5 w-full h-full p-1 opacity-75">
            {[...Array(25)].map((_, idx) => (
              <div
                key={idx}
                className={`rounded-xs ${
                  (idx * 7 + 13) % 5 === 0 || idx % 3 === 0 ? 'bg-text-dark' : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        </div>
        <span className="text-[8px] text-text-muted font-black tracking-widest uppercase mt-2">
          SCAN QR CODE
        </span>

        {booking.status === 'Confirmed' && (
          <button
            onClick={() => onCancel(booking.id)}
            className="absolute -bottom-3 text-[9px] font-black text-red-500 hover:text-red-700 bg-white hover:bg-red-50 border border-pet-border rounded-lg px-2 py-1 transition-colors"
          >
            Cancel Booking
          </button>
        )}
      </div>
    </div>
  );
};

export default TicketWalletCard;