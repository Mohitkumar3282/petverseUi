import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Search, Filter } from 'lucide-react';
import { startConsultation } from '../../../store/doctorSlice';
import DoctorCard from '../components/DoctorCard';

const VetList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { doctors } = useSelector((state) => state.doctor);

  const initialSpecialty = searchParams.get('specialty') || 'All';
  const [selectedSpecialty, setSelectedSpecialty] = useState(initialSpecialty);
  const [searchTerm, setSearchTerm] = useState('');
  const [onlineOnly, setOnlineOnly] = useState(false);

  // Sync state with query parameters if they change
  useEffect(() => {
    const specParam = searchParams.get('specialty');
    if (specParam) {
      setSelectedSpecialty(specParam);
    }
  }, [searchParams]);

  const specialties = ['All', 'General Practitioner', 'Veterinary Surgeon', 'Veterinary Nutritionist', 'Dermatologist'];

  const filteredDoctors = doctors.filter((doc) => {
    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.hospital.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesOnline = !onlineOnly || doc.online;
    return matchesSpecialty && matchesSearch && matchesOnline;
  });

  const handleStartConsultation = (docId) => {
    dispatch(startConsultation(docId));
    navigate('/doctor/video');
  };

  const handleBookAppointment = (docId) => {
    navigate(`/doctor/profile/${docId}`);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header back bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/doctor')}
            className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">
              CLINICAL DIRECTORY
            </span>
            <h2 className="text-xl font-extrabold text-text-dark">Find Veterinarians</h2>
          </div>
        </div>

        {/* Global directory search */}
        <div className="w-full sm:max-w-xs relative">
          <input
            type="text"
            placeholder="Search doctors, hospitals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-pet-border text-xs font-bold text-text-dark rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-3" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Left filter side card */}
        <div className="bg-white p-5 rounded-3xl border border-pet-border/60 shadow-xs space-y-5">
          <div className="flex items-center gap-1.5 border-b border-pet-border pb-3">
            <Filter className="w-4 h-4 text-primary" />
            <h3 className="text-xs font-black uppercase text-text-dark">Specialty Filters</h3>
          </div>

          <div className="space-y-1">
            {specialties.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialty(spec)}
                className={`w-full text-left py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  selectedSpecialty === spec
                    ? 'bg-pet-accent text-primary'
                    : 'hover:bg-pet-cream text-text-dark'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-pet-border/30 pt-3">
            <span className="text-xs font-bold text-text-dark">Online Vets Only</span>
            <button
              onClick={() => setOnlineOnly(!onlineOnly)}
              className={`w-10 h-6 rounded-full p-1 transition-all ${
                onlineOnly ? 'bg-primary' : 'bg-gray-200'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-all transform ${
                  onlineOnly ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Right Doctor Cards grid list */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex justify-between items-baseline text-xs text-text-muted font-bold">
            <span>Found {filteredDoctors.length} doctors</span>
            <span>All doctors verified by Council</span>
          </div>

          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredDoctors.map((doc) => (
                <DoctorCard
                  key={doc.id}
                  doctor={doc}
                  onBook={handleBookAppointment}
                  onStartCall={handleStartConsultation}
                />
              ))}
            </div>
          ) : (
            <div className="py-16 bg-white rounded-3xl border border-pet-border/60 text-center space-y-4 shadow-xs">
              <span className="text-4xl block">👩‍⚕️</span>
              <div>
                <h4 className="text-xs font-black text-text-dark">No Vets Match Your Criteria</h4>
                <p className="text-[10px] text-text-muted mt-1 font-medium">
                  Try checking different specialties or disabling the online-only selector toggle.
                  Our emergency hotdial remains open 24/7.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VetList;