import React from 'react';
import { Calendar, User, FileText } from 'lucide-react';

const MedicalRecordRow = ({ record }) => {
  return (
    <div className="bg-white rounded-3xl p-5 border border-pet-border/60 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex gap-4 items-start">
        <div className="w-10 h-10 rounded-2xl bg-pet-pink flex items-center justify-center text-xl shrink-0 select-none border border-pet-border/40">
          🩺
        </div>
        <div className="space-y-1">
          <div className="flex flex-wrap gap-2 items-center">
            <h4 className="text-xs font-black text-text-dark">{record.illness}</h4>
            <span className="text-[9px] font-bold text-text-muted bg-pet-cream border border-pet-border px-2 py-0.5 rounded-full flex items-center gap-1">
              <Calendar className="w-3 h-3 text-primary" /> {record.date}
            </span>
          </div>
          <p className="text-[10px] text-text-muted font-bold flex items-center gap-1">
            <User className="w-3.5 h-3.5 text-primary" /> Prescribed by {record.doctorName}
          </p>
          <div className="text-[10px] text-text-muted font-medium pt-1 leading-relaxed">
            <span className="font-extrabold text-text-dark">Treatment:</span> {record.treatment}
          </div>
        </div>
      </div>

      <div className="md:text-right bg-orange-50/40 md:bg-transparent p-3 md:p-0 rounded-2xl border border-orange-100 md:border-none flex flex-col gap-1 shrink-0">
        <span className="text-[9px] text-[#FF5C00] font-black uppercase flex items-center md:justify-end gap-1">
          <FileText className="w-3.5 h-3.5" /> Prescription
        </span>
        <p className="text-[10px] text-text-dark font-black mt-0.5 italic leading-relaxed">
          "{record.prescriptionText}"
        </p>
      </div>
    </div>
  );
};

export default MedicalRecordRow;