import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Ticket } from 'lucide-react';
import { cancelEventBooking } from '../../../store/eventSlice';
import TicketWalletCard from '../components/TicketWalletCard';
import EmptyState from '../../../shared/components/EmptyState';

const TicketWallet = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { bookings } = useSelector((state) => state.events);

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this event ticket booking?')) {
      dispatch(cancelEventBooking(bookingId));
      alert('Event ticket cancelled. Refund initiated to source account.');
    }
  };

  if (bookings.length === 0) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <EmptyState
          type="empty-tickets"
          title="No Tickets Booked Yet"
          description="Buddy hasn't been signed up for any birthday parties, agility trials, or social camp gatherings."
          actionText="Discover Social Events"
          onAction={() => navigate('/events')}
        />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header navigations */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/events')}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">
            ENTRY PASSES
          </span>
          <h2 className="text-xl font-extrabold text-text-dark">My Tickets Wallet</h2>
        </div>
      </div>

      {/* Ticket List grid */}
      <div className="space-y-6">
        {bookings.map((bkg) => (
          <TicketWalletCard
            key={bkg.id}
            booking={bkg}
            onCancel={handleCancelBooking}
          />
        ))}
      </div>
    </div>
  );
};

export default TicketWallet;