import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, CheckSquare, Sparkles } from 'lucide-react';
import { bookAppointment } from '../../../store/doctorSlice';

const VetProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { doctors } = useSelector((state) => state.doctor);
  const doctor = doctors.find((doc) => doc.id === id);

  const [date, setDate] = useState('2026-06-25');
  const [time, setTime] = useState('11:00 AM');
  const [type, setType] = useState('Video Consultation'); // Video Consultation or In-Clinic Visit
  const [notes, setNotes] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  if (!doctor) {
    return (
      <div className="p-6 text-center space-y-4 max-w-lg mx-auto">
        <h3 className="text-sm font-black text-text-dark">Doctor Profile Not Found</h3>
        <button
          onClick={() => navigate('/doctor/list')}
          className="py-2.5 px-4 bg-primary text-white rounded-xl text-xs font-bold"
        >
          Back to Directory
        </button>
      </div>
    );
  }

  const handleBooking = (e) => {
    e.preventDefault();
    dispatch(
      bookAppointment({
        doctorId: doctor.id,
        type,
        date,
        time,
        notes
      })
    );
    setBookingSuccess(true);
    setTimeout(() => {
      navigate('/doctor');
    }, 1500);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate('/doctor/list')}
          className="flex items-center gap-2 text-xs font-bold text-text-muted hover:text-primary transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Directory
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Left: Biography details */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-pet-border/60 shadow-xs space-y-5">
            <div className="flex gap-4 items-start border-b border-pet-border/30 pb-4">
              <div className="w-16 h-16 rounded-2xl bg-pet-pink border border-pet-border/40 flex items-center justify-center text-4xl shrink-0 select-none">
                {doctor.image}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-base font-extrabold text-text-dark">{doctor.name}</h2>
                  {doctor.verified && (
                    <span className="text-[10px] text-teal-600 font-extrabold" title="Verified Surgeon">
                      ✓
                    </span>
                  )}
                </div>
                <span className="text-xs font-black text-primary uppercase block">
                  {doctor.specialty}
                </span>
                <span className="text-[10px] text-text-muted font-bold block">
                  {doctor.education} • {doctor.experience} Experience
                </span>
              </div>
            </div>

            {/* Doctor Bio and hospital details */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <h4 className="text-[10px] text-text-muted font-black uppercase tracking-wider">Biography</h4>
                <p className="text-xs text-text-muted font-medium leading-relaxed">
                  {doctor.bio}
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-[10px] text-text-muted font-black uppercase tracking-wider">Hospital Clinic</h4>
                <div className="flex items-start gap-2 text-xs font-semibold text-text-dark bg-pet-cream/50 p-3 rounded-xl border border-pet-border/20">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{doctor.hospital}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Booking Form Card */}
        <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 shadow-xs space-y-4">
          <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider border-b border-pet-border/60 pb-3 flex items-center gap-1.5">
            📅 Book Session
          </h3>

          {bookingSuccess ? (
            <div className="text-center space-y-3 py-6">
              <span className="text-3xl block">🎉</span>
              <h4 className="text-xs font-black text-emerald-600">Booking Confirmed!</h4>
              <p className="text-[9px] text-text-muted font-bold">
                Redirecting back to veterinary discovery panel...
              </p>
            </div>
          ) : (
            <form onSubmit={handleBooking} className="space-y-3.5 text-xs">
              {/* Type Slot selection */}
              <div className="space-y-1">
                <label className="text-[10px] text-text-muted font-black uppercase">Session Mode</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setType('Video Consultation')}
                    className={`py-2 px-2 rounded-xl border text-[9px] font-black transition-all cursor-pointer ${
                      type === 'Video Consultation'
                        ? 'border-primary bg-pet-accent text-primary font-black shadow-xs'
                        : 'border-pet-border bg-white text-text-dark'
                    }`}
                  >
                    📽️ Online Video
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('In-Clinic Visit')}
                    className={`py-2 px-2 rounded-xl border text-[9px] font-black transition-all cursor-pointer ${
                      type === 'In-Clinic Visit'
                        ? 'border-primary bg-pet-accent text-primary font-black shadow-xs'
                        : 'border-pet-border bg-white text-text-dark'
                    }`}
                  >
                    🏥 In-Clinic
                  </button>
                </div>
              </div>

              {/* Date Input */}
              <div className="space-y-1">
                <label className="text-[10px] text-text-muted font-black uppercase">Session Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-white focus:outline-none"
                />
              </div>

              {/* Time Slots select */}
              <div className="space-y-1">
                <label className="text-[10px] text-text-muted font-black uppercase block">Available Slot</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {doctor.availableSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-2 text-[9px] font-black rounded-lg border cursor-pointer transition-all ${
                        time === slot
                          ? 'border-primary bg-pet-accent text-primary font-black'
                          : 'border-pet-border bg-white text-text-dark'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Symptoms Input notes */}
              <div className="space-y-1">
                <label className="text-[10px] text-text-muted font-black uppercase">Symptoms / Reason</label>
                <textarea
                  placeholder="e.g. Skin allergy flare ups, scratching, digestion check..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows="2"
                  className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-white focus:outline-none resize-none"
                />
              </div>

              {/* Cost breakdown */}
              <div className="flex justify-between border-t border-pet-border/30 pt-3 text-xs font-extrabold text-text-dark">
                <span>Consultation Fee:</span>
                <span className="text-primary font-black">₹{doctor.fee}</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white hover:from-orange-500 hover:to-[#ff6719] rounded-xl text-[10px] font-black shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all"
              >
                Confirm Appointment Reservation
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default VetProfile;