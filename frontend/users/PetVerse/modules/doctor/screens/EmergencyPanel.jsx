import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, AlertTriangle, ShieldCheck, MapPin } from 'lucide-react';

const EmergencyPanel = () => {
  const navigate = useNavigate();

  const [activeCase, setActiveCase] = useState(null);
  const [searchingVets, setSearchingVets] = useState(false);

  const emergencyCases = [
    { type: 'Swallowed Poison / Foreign Object', desc: 'Buddy ate chocolate, rodent poison, or plastic toys.', severity: 'CRITICAL' },
    { type: 'Heavy Bleeding / Trauma injury', desc: 'Dog fight wounds, cuts, bone fractures, road accident.', severity: 'CRITICAL' },
    { type: 'Unconsciousness / Severe Seizures', desc: 'Pet is unresponsive, stiffening, or shaking continuously.', severity: 'CRITICAL' },
    { type: 'Heatstroke / Labored Breathing', desc: 'Heavy gasping, blue gums, body temperature over 104°F.', severity: 'CRITICAL' }
  ];

  const nearClinics = [
    { name: 'Clover Emergency Trauma Care', distance: '1.2 km', phone: '+91 80 4123 4567', doc: 'Dr. Ananya Sharma', open: '24 Hours Open' },
    { name: 'Apex Pet Specialty Hospital', distance: '2.8 km', phone: '+91 80 5678 9012', doc: 'Dr. Vikram Malhotra', open: '24 Hours Open' },
    { name: 'HAL Sports Ground Vet ICU', distance: '4.5 km', phone: '+91 80 8901 2345', doc: 'Dr. Ramesh Rao', open: '24 Hours Open' }
  ];

  const handleTriggerEmergency = (caseType) => {
    setActiveCase(caseType);
    setSearchingVets(true);
    setTimeout(() => {
      setSearchingVets(false);
    }, 1500);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header navigations */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/doctor')}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-red-600 block">
            CRITICAL TRIAGE
          </span>
          <h2 className="text-xl font-extrabold text-text-dark">Vet Emergency Desk</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Select emergency case */}
        <div className="lg:col-span-2 space-y-5 bg-white p-6 rounded-3xl border border-red-100 shadow-sm">
          <div className="flex gap-2 items-center text-red-600 font-extrabold text-xs">
            <AlertTriangle className="w-4.5 h-4.5 animate-bounce-slow" />
            <span>SELECT CRITICAL SYMPTOM TYPE</span>
          </div>

          <div className="space-y-3.5">
            {emergencyCases.map((item) => (
              <div
                key={item.type}
                onClick={() => handleTriggerEmergency(item.type)}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex justify-between items-center ${
                  activeCase === item.type
                    ? 'border-red-500 bg-red-50/30'
                    : 'border-pet-border bg-white hover:border-red-300'
                }`}
              >
                <div>
                  <h4 className="text-xs font-black text-text-dark">{item.type}</h4>
                  <p className="text-[10px] text-text-muted font-bold mt-0.5">{item.desc}</p>
                </div>
                <span className="text-[8px] font-black text-white bg-red-600 px-2 py-0.5 rounded uppercase tracking-wider shrink-0">
                  {item.severity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Local emergency hospitals */}
        <div className="space-y-5">
          <div className="bg-pet-pink rounded-3xl p-5 border border-pet-border/60 shadow-xs space-y-4">
            <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider border-b border-pet-border/30 pb-3 flex items-center gap-1.5">
              🏥 Nearest ICU Clinics
            </h3>

            {searchingVets ? (
              <div className="text-center py-8 space-y-3">
                <span className="w-8 h-8 rounded-full border-2 border-red-500 border-t-transparent animate-spin inline-block"></span>
                <p className="text-[10px] text-text-muted font-black uppercase">
                  Locating nearest ambulances & ER rooms...
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {nearClinics.map((clinic) => (
                  <div
                    key={clinic.name}
                    className="bg-white p-3.5 rounded-2xl border border-pet-border/50 space-y-2 text-xs"
                  >
                    <div className="flex justify-between items-start font-bold text-text-dark">
                      <div>
                        <h4 className="font-extrabold text-[11px] leading-tight">{clinic.name}</h4>
                        <span className="text-[9px] text-red-600 block mt-0.5 uppercase tracking-wider font-extrabold">
                          {clinic.open}
                        </span>
                      </div>
                      <span className="text-[9px] font-bold text-text-muted shrink-0 flex items-center gap-0.5">
                        <MapPin className="w-3 h-3 text-primary" /> {clinic.distance}
                      </span>
                    </div>

                    <div className="flex justify-between items-center border-t border-pet-border/25 pt-2.5">
                      <span className="text-[9px] text-text-muted font-bold block">
                        On Duty: {clinic.doc}
                      </span>
                      <a
                        href={`tel:${clinic.phone}`}
                        className="py-1.5 px-3 bg-red-600 hover:bg-red-700 text-white rounded-lg text-[9px] font-black flex items-center gap-1 cursor-pointer transition-all shadow-xs"
                      >
                        <Phone className="w-3 h-3" /> Call ICU
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyPanel;