import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Video, Calendar, ArrowRight, Search, Activity, Heart } from 'lucide-react';
import { startConsultation } from '../../../store/doctorSlice';
import DoctorCard from '../components/DoctorCard';

const VetDiscovery = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { doctors, appointments, vaccinations } = useSelector((state) => state.doctor);

  const [searchQuery, setSearchQuery] = useState('');

  const specialties = [
    { name: 'General Practitioner', desc: 'General consultations, ticks, allergies', icon: '🩺' },
    { name: 'Veterinary Surgeon', desc: 'Soft-tissue, bone fractures, surgeries', icon: '✂️' },
    { name: 'Veterinary Nutritionist', desc: 'Custom diets, obesity, therapeutic care', icon: '🥑' },
    { name: 'Dermatologist', desc: 'Allergies, ear scratching, skin issues', icon: '🔬' }
  ];

  // Online doctors filter
  const onlineDoctors = doctors.filter((d) => d.online);

  const handleStartConsultation = (docId) => {
    dispatch(startConsultation(docId));
    navigate('/doctor/video');
  };

  const handleBookAppointment = (docId) => {
    navigate(`/doctor/profile/${docId}`);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* 24/7 Clinical Emergency Hotline Pulsers Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-red-50 border border-red-100 rounded-3xl p-5 shadow-xs">
        <div className="flex gap-3 items-center">
          <span className="w-3.5 h-3.5 rounded-full bg-red-500 animate-ping"></span>
          <div>
            <h4 className="text-xs font-black text-red-800 uppercase tracking-wider">
              24/7 Veterinary Emergency Hotline
            </h4>
            <p className="text-[10px] text-red-700/85 mt-0.5 font-bold">
              Buddy needs immediate triage or swallowed something? Call an emergency surgeon instantly.
            </p>
          </div>
        </div>
        <button
          onClick={() => navigate('/doctor/emergency')}
          className="w-full md:w-auto py-2.5 px-5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black shadow-md cursor-pointer transition-all flex items-center justify-center gap-1"
        >
          🚨 Emergency Hotdial
        </button>
      </div>

      {/* Hero Banner Area */}
      <div className="bg-primary/95 text-white rounded-3xl p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-md border border-teal-700">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="space-y-4 max-w-xl text-center md:text-left z-10">
          <span className="bg-orange-500 text-white text-[9px] font-black tracking-widest px-3 py-1 rounded-full uppercase">
            VET ON DEMAND
          </span>
          <h2 className="text-xl md:text-3xl font-black leading-tight">
            Consult India's Top Certified Veterinarians in under 10 Minutes!
          </h2>
          <p className="text-xs text-teal-50 font-medium">
            Connect instantly via secure video chat. Get digital prescriptions, dietary guidelines, and continuous health tracking.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-[10px] font-bold text-teal-100">
            <span>✓ Verified BVSc Surgeons</span>
            <span>✓ ISO Certified Clinics</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 z-10 min-w-[200px]">
          <button
            onClick={() => navigate('/doctor/list')}
            className="w-full py-3.5 px-6 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white hover:from-orange-500 hover:to-[#ff6b18] rounded-xl text-xs font-black shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-300"
          >
            Discover Doctors <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-[9px] text-teal-100 font-bold uppercase tracking-wider">
            ★ Verified Review Scores 4.9/5
          </span>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Side: Specialties & Online Consults */}
        <div className="lg:col-span-2 space-y-8">
          {/* Specialties category Grid */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold tracking-tight text-text-dark uppercase">
              Specialist Departments
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {specialties.map((dept) => (
                <div
                  key={dept.name}
                  onClick={() => navigate(`/doctor/list?specialty=${dept.name}`)}
                  className="bg-white p-4 rounded-3xl border border-pet-border/60 hover:border-text-muted transition-all duration-300 cursor-pointer flex gap-4 items-center group shadow-xs"
                >
                  <div className="w-12 h-12 rounded-2xl bg-pet-pink flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform select-none">
                    {dept.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-text-dark">{dept.name}</h4>
                    <p className="text-[10px] text-text-muted mt-0.5 leading-snug font-medium">
                      {dept.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* List of Online Doctors */}
          <div className="space-y-4">
            <div className="flex justify-between items-baseline">
              <h3 className="text-sm font-extrabold tracking-tight text-text-dark uppercase">
                Available Doctors Online ({onlineDoctors.length})
              </h3>
              <button
                onClick={() => navigate('/doctor/list')}
                className="text-[11px] font-bold text-primary hover:underline"
              >
                View All Vets
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {onlineDoctors.map((doc) => (
                <DoctorCard
                  key={doc.id}
                  doctor={doc}
                  onBook={handleBookAppointment}
                  onStartCall={handleStartConsultation}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Health trackers / Appointments */}
        <div className="space-y-8">
          {/* Active Appointments panel */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold tracking-tight text-text-dark uppercase">
              Upcoming Appointments
            </h3>
            {appointments.length > 0 ? (
              <div className="space-y-3.5">
                {appointments.slice(0, 2).map((apt) => (
                  <div
                    key={apt.id}
                    className="bg-pet-pink rounded-3xl p-4.5 border border-pet-border/60 space-y-3 shadow-xs"
                  >
                    <div className="flex justify-between items-start border-b border-pet-border/40 pb-2.5">
                      <div>
                        <span className="text-[9px] text-text-muted block uppercase">
                          {apt.type}
                        </span>
                        <h4 className="text-xs font-black text-text-dark">
                          {apt.doctor.name}
                        </h4>
                      </div>
                      <span className="text-[9px] font-black text-primary bg-pet-accent/80 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {apt.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[10px] font-bold text-text-muted">
                      <span>📅 {apt.date}</span>
                      <span>⏰ {apt.time}</span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate('/doctor/records')}
                        className="w-full py-2 bg-white hover:bg-pet-sky text-text-dark hover:text-primary rounded-xl border border-pet-border/60 text-[10px] font-black transition-all"
                      >
                        Clinical Summary
                      </button>
                      {apt.doctor.online && apt.status === 'Confirmed' && (
                        <button
                          onClick={() => handleStartConsultation(apt.doctor.id)}
                          className="w-full py-2 bg-primary hover:bg-primary-dark text-white rounded-xl text-[10px] font-black transition-all shadow-xs"
                        >
                          Join Call
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-5 rounded-3xl border border-pet-border/60 text-center text-xs text-text-muted font-bold shadow-xs">
                No upcoming consultations.
              </div>
            )}
          </div>

          {/* Quick health summary (Vaccinations info) */}
          <div className="space-y-4 bg-white p-5 rounded-3xl border border-pet-border/60 shadow-xs">
            <div className="flex justify-between items-center border-b border-pet-border/30 pb-3">
              <h4 className="text-xs font-black text-text-dark uppercase tracking-wider">
                Vaccination Log
              </h4>
              <button
                onClick={() => navigate('/doctor/records/vaccines/manage')}
                className="text-[10px] font-black text-primary hover:underline"
              >
                Manage
              </button>
            </div>

            <div className="space-y-2.5">
              {vaccinations.slice(0, 3).map((v) => (
                <div key={v.id} className="flex justify-between items-center text-[10px] font-bold">
                  <span className="text-text-dark font-black">💉 {v.name}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wider ${
                      v.status === 'Active'
                        ? 'bg-green-50 text-green-600 border border-green-200'
                        : 'bg-red-50 text-red-600 border border-red-200'
                    }`}
                  >
                    {v.status}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate('/doctor/records')}
              className="w-full py-2 bg-pet-cream border border-pet-border text-text-dark hover:bg-pet-sky hover:text-primary rounded-xl text-[10px] font-black transition-all text-center block"
            >
              View Complete Medical Records
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VetDiscovery;