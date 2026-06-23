import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Video, Calendar } from 'lucide-react';
import RatingStars from '../../../shared/components/RatingStars';

const DoctorCard = ({ doctor, onBook, onStartCall }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-pet-pink rounded-3xl p-5 border border-pet-border/60 hover:border-text-muted transition-all duration-300 flex flex-col justify-between cursor-pointer group shadow-xs">
      <div className="space-y-4">
        {/* Doctor Identity Header */}
        <div className="flex gap-3.5 items-start">
          <div className="w-14 h-14 rounded-2xl bg-white border border-pet-border/30 flex items-center justify-center text-3xl group-hover:scale-105 transition-transform shrink-0 select-none">
            {doctor.image}
          </div>
          <div>
            <div className="flex items-center gap-1">
              <h4 className="text-xs font-black text-text-dark">{doctor.name}</h4>
              {doctor.verified && (
                <span className="text-[10px] text-teal-600 font-extrabold" title="Verified Professional">
                  ✓
                </span>
              )}
            </div>
            <span className="text-[10px] text-primary font-black uppercase block mt-0.5">
              {doctor.specialty}
            </span>
            <span className="text-[9px] text-text-muted font-bold block">
              {doctor.experience} Exp • {doctor.hospital}
            </span>
          </div>
        </div>

        {/* Rating and Fees stats */}
        <div className="flex justify-between items-center bg-white/45 p-3 rounded-2xl border border-pet-border/30 text-xs">
          <div className="flex items-center gap-1 font-bold">
            <RatingStars rating={doctor.rating} size="w-3.5 h-3.5" />
            <span className="text-[10px] text-text-muted mt-0.5">({doctor.reviewsCount})</span>
          </div>
          <div>
            <span className="text-[9px] text-text-muted block text-right font-semibold">FEE</span>
            <span className="font-extrabold text-text-dark">₹{doctor.fee}</span>
          </div>
        </div>

        <p className="text-[10px] text-text-muted font-medium leading-relaxed line-clamp-2">
          {doctor.bio}
        </p>
      </div>

      {/* Booking and Consult Online triggers */}
      <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-pet-border/30">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onBook(doctor.id);
          }}
          className="py-2.5 bg-white border border-pet-border hover:bg-pet-sky hover:text-primary text-text-dark text-[10px] font-black rounded-xl flex items-center justify-center gap-1 transition-all cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" /> Book Clinic
        </button>

        {doctor.online ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStartCall(doctor.id);
            }}
            className="py-2.5 bg-gradient-to-r from-teal-400 to-emerald-500 hover:from-teal-500 hover:to-emerald-600 text-white text-[10px] font-black rounded-xl flex items-center justify-center gap-1 transition-all cursor-pointer shadow-xs animate-pulse-slow"
          >
            <Video className="w-3.5 h-3.5 animate-bounce-slow" /> Consult Online
          </button>
        ) : (
          <div className="py-2.5 bg-gray-100 text-gray-400 text-[10px] font-black rounded-xl flex items-center justify-center gap-1 select-none text-center">
            Offline
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorCard;