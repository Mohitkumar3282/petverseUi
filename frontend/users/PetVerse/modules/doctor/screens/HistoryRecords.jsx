import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Award, Activity } from 'lucide-react';
import MedicalRecordRow from '../components/MedicalRecordRow';

const HistoryRecords = () => {
  const navigate = useNavigate();
  const { medicalHistory, vaccinations } = useSelector((state) => state.doctor);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header navigations */}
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
              CLINICAL HISTORY
            </span>
            <h2 className="text-xl font-extrabold text-text-dark">Pet Medical Records</h2>
          </div>
        </div>

        <button
          onClick={() => navigate('/doctor/records/vaccines/manage')}
          className="w-full sm:w-auto py-2.5 px-4 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black flex items-center justify-center gap-1 cursor-pointer transition-all shadow-xs"
        >
          <Plus className="w-4 h-4" /> Log Vaccination
        </button>
      </div>

      {/* Main Grid: Vaccination details and Illness histories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left: Vaccination checklist summaries */}
        <div className="space-y-4 bg-white p-5 rounded-3xl border border-pet-border/60 shadow-xs">
          <div className="flex items-center gap-1.5 border-b border-pet-border/30 pb-3">
            <Award className="w-4.5 h-4.5 text-primary" />
            <h3 className="text-xs font-black uppercase text-text-dark">Vaccination Tracker</h3>
          </div>

          <div className="space-y-4">
            {vaccinations.map((vac) => {
              const isActive = vac.status === 'Active';
              return (
                <div
                  key={vac.id}
                  className={`p-3 rounded-2xl border flex flex-col justify-between h-28 relative overflow-hidden ${
                    isActive
                      ? 'border-emerald-200 bg-emerald-50/20'
                      : 'border-red-200 bg-red-50/20'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-black text-text-dark leading-tight">
                        💉 {vac.name}
                      </span>
                      <span
                        className={`text-[8px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          isActive
                            ? 'bg-green-100 text-green-700 border border-green-200'
                            : 'bg-red-100 text-red-700 border border-red-200'
                        }`}
                      >
                        {vac.status}
                      </span>
                    </div>
                    <p className="text-[9px] text-text-muted font-bold">Pet: {vac.petName}</p>
                  </div>

                  <div className="border-t border-pet-border/20 pt-2 flex items-center justify-between text-[9px] font-bold text-text-muted">
                    <span>Administered: {vac.dateGiven}</span>
                    <span className={isActive ? 'text-text-muted' : 'text-red-600 font-extrabold'}>
                      Due: {vac.dateDue}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed medical rows */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-1.5 pb-2">
            <Activity className="w-4.5 h-4.5 text-primary" />
            <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider">
              Diagnosis & Prescription History ({medicalHistory.length})
            </h3>
          </div>

          {medicalHistory.length > 0 ? (
            <div className="space-y-4">
              {medicalHistory.map((record) => (
                <MedicalRecordRow key={record.id} record={record} />
              ))}
            </div>
          ) : (
            <div className="py-16 bg-white rounded-3xl border border-pet-border/60 text-center space-y-3">
              <span className="text-3xl block">🩺</span>
              <p className="text-xs text-text-muted font-bold">No prescription history found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryRecords;