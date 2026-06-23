import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Ticket, Sparkles } from 'lucide-react';
import { bookEvent } from '../../../store/eventSlice';

const EventBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { events } = useSelector((state) => state.events);

  const event = events.find((e) => e.id === id);

  const [date, setDate] = useState(event?.date || '2026-07-05');
  const [timeSlot, setTimeSlot] = useState(event?.time || '04:00 PM - 07:00 PM');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  if (!event) {
    return (
      <div className="p-6 text-center space-y-4 max-w-lg mx-auto">
        <h3 className="text-sm font-black text-text-dark">Event Not Found</h3>
        <button
          onClick={() => navigate('/events')}
          className="py-2.5 px-4 bg-primary text-white rounded-xl text-xs font-bold font-sans"
        >
          Back to Events
        </button>
      </div>
    );
  }

  const handleAddonToggle = (key) => {
    if (selectedAddons.includes(key)) {
      setSelectedAddons(selectedAddons.filter((a) => a !== key));
    } else {
      setSelectedAddons([...selectedAddons, key]);
    }
  };

  // Pricing calculations
  const baseFee = event.fee;
  const addonTotal = selectedAddons.reduce((acc, key) => {
    return acc + (event.vendors[key]?.price || 0);
  }, 0);
  const grandTotal = baseFee + addonTotal;

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      dispatch(
        bookEvent({
          eventId: event.id,
          timeSlot,
          date,
          selectedAddons,
          addonTotal
        })
      );
      setSubmitting(false);
      navigate('/events/tickets');
      alert('Event admission ticket booked successfully! Check your tickets wallet.');
    }, 1200);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header back bar */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(`/events/detail/${event.id}`)}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">
            ADMISSION PORTAL
          </span>
          <h2 className="text-xl font-extrabold text-text-dark">Reserve Party Ticket</h2>
        </div>
      </div>

      <form
        onSubmit={handleConfirmBooking}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start"
      >
        {/* Left Columns: Vendor Addons checklist & slot picks */}
        <div className="lg:col-span-2 space-y-6">
          {/* Booking Slots card */}
          <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-4">
            <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider">
              1. Event Date & Timing
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold text-text-dark">
              <div className="space-y-1">
                <label className="text-[10px] text-text-muted font-black uppercase">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-white focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-text-muted font-black uppercase">Timing Slot</label>
                <input
                  type="text"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  required
                  className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Vendors selection card */}
          {event.vendors && Object.keys(event.vendors).length > 0 && (
            <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-4">
              <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider">
                2. Customize Party Add-ons (Optional)
              </h3>
              <div className="space-y-3">
                {Object.entries(event.vendors).map(([key, vendor]) => {
                  const isChecked = selectedAddons.includes(key);
                  return (
                    <div
                      key={key}
                      onClick={() => handleAddonToggle(key)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer flex justify-between items-center transition-all ${
                        isChecked
                          ? 'border-primary bg-pet-accent/35 shadow-xs'
                          : 'border-pet-border bg-white hover:border-text-muted'
                      }`}
                    >
                      <div className="flex gap-3 items-center">
                        <div
                          className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-colors ${
                            isChecked ? 'bg-primary border-primary text-white' : 'border-gray-300'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <span className="text-[9px] uppercase font-black tracking-wider text-orange-600 block">
                            {key} Services
                          </span>
                          <span className="font-extrabold text-xs text-text-dark mt-0.5 block">
                            {vendor.name}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-black text-text-dark shrink-0">₹{vendor.price}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Invoice breakdowns & Payment triggers */}
        <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 shadow-xs space-y-4">
          <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider border-b border-pet-border/60 pb-3 flex items-center gap-1.5">
            <Ticket className="w-4.5 h-4.5 text-primary" /> Invoice Summary
          </h3>

          <div className="space-y-2.5 text-xs font-medium text-text-muted">
            <div className="flex justify-between">
              <span>Standard Admission</span>
              <span className="font-bold text-text-dark">
                {baseFee === 0 ? 'FREE' : `₹${baseFee}`}
              </span>
            </div>
            {addonTotal > 0 && (
              <div className="flex justify-between">
                <span>Vendor Add-on Services</span>
                <span className="font-bold text-text-dark">₹{addonTotal}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-pet-border/80 pt-3 font-extrabold text-text-dark text-sm">
              <span>Grand Total</span>
              <span className="text-primary text-base font-black">₹{grandTotal}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white hover:from-orange-500 hover:to-[#ff6719] rounded-xl text-xs font-black shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-300"
          >
            {submitting ? 'Confirming Reservation...' : 'Confirm Ticket Reservation'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EventBooking;