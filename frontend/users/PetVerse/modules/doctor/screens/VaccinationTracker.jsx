import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Plus } from 'lucide-react';
import { addVaccinationRecord } from '../../../store/doctorSlice';

const VaccinationTracker = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { vaccinations } = useSelector((state) => state.doctor);

  const [petName, setPetName] = useState('Buddy');
  const [name, setName] = useState('');
  const [dateGiven, setDateGiven] = useState('');
  const [dateDue, setDateDue] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleAddRecord = (e) => {
    e.preventDefault();
    if (!name || !dateGiven || !dateDue) {
      alert('Please fill out all vaccination details.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      dispatch(
        addVaccinationRecord({
          petName,
          name,
          dateGiven,
          dateDue
        })
      );
      setSubmitting(false);
      navigate('/doctor/records');
    }, 1000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header navigations */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/doctor/records')}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">
            VACCINE PORTAL
          </span>
          <h2 className="text-xl font-extrabold text-text-dark">Log Vaccination Record</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Form: Add Log details */}
        <div className="lg:col-span-2 bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-4">
          <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider">
            Immunization Entry Form
          </h3>

          <form onSubmit={handleAddRecord} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-text-muted font-black uppercase">Pet Name</label>
                <input
                  type="text"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  required
                  className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-text-muted font-black uppercase">Vaccine Name</label>
                <input
                  type="text"
                  placeholder="e.g. Anti-Rabies, DHPP Booster..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-text-muted font-black uppercase">Date Administered</label>
                <input
                  type="date"
                  value={dateGiven}
                  onChange={(e) => setDateGiven(e.target.value)}
                  required
                  className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-text-muted font-black uppercase">Next Due Date</label>
                <input
                  type="date"
                  value={dateDue}
                  onChange={(e) => setDateDue(e.target.value)}
                  required
                  className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white hover:from-orange-500 hover:to-[#ff6719] rounded-xl text-[10px] font-black shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all"
            >
              <Save className="w-4 h-4" /> {submitting ? 'Saving Record...' : 'Log Vaccine Record'}
            </button>
          </form>
        </div>

        {/* Right Info: Chewy guidelines */}
        <div className="bg-white p-5 rounded-3xl border border-pet-border/60 shadow-xs space-y-4">
          <h4 className="text-xs font-extrabold text-text-dark uppercase tracking-wider border-b border-pet-border/30 pb-2.5">
            Vaccination Guidelines
          </h4>
          <p className="text-[10px] text-text-muted font-semibold leading-relaxed">
            Keeping pet vaccinations up-to-date helps build active antibodies and prevents viral
            diseases (distemper, rabies, canine parvo) from causing fatal health concerns.
          </p>
          <div className="space-y-2 text-[9px] font-bold text-text-dark bg-pet-pink/40 p-3 rounded-2xl border border-pet-border/25">
            <span className="block font-black text-primary">RECOMMENDED SCHEDULES:</span>
            <span>• Anti-Rabies: Once every 12 months</span>
            <span className="block">• DHPP Combo: Once every 1-3 years depending on boosters</span>
            <span>• Leptospirosis: Once every 12 months (highly recommended in monsoons)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VaccinationTracker;