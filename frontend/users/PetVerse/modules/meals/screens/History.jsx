import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import StatusBadge from '../../../shared/components/StatusBadge';

const History = () => {
  const navigate = useNavigate();
  const { history } = useSelector((state) => state.meals);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button 
          onClick={() => navigate('/')}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">Delivered Orders</span>
          <h2 className="text-xl font-extrabold text-text-dark">Meal History Logs</h2>
        </div>
      </div>

      <div className="space-y-4">
        {history.map((record) => (
          <div key={record.id} className="bg-pet-pink rounded-3xl p-5 border border-pet-border/60 flex flex-col md:flex-row justify-between gap-4 items-start md:items-center shadow-xs">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-pet-accent flex items-center justify-center text-2xl select-none shrink-0 border border-pet-border/50">
                📦
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-black text-text-dark">Delivery ID: {record.id}</h4>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {record.items.map((it, idx) => (
                    <span key={idx} className="text-[9px] font-bold text-text-muted bg-white border border-pet-border px-1.5 py-0.5 rounded">
                      {it.name} (Qty: {it.qty})
                    </span>
                  ))}
                </div>
                <p className="text-[10px] text-text-muted font-bold">Cost Rate: ₹{record.cost} • Delivery Date: {record.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto border-t md:border-t-0 border-pet-border/30 pt-3 md:pt-0 justify-between md:justify-end">
              <StatusBadge status={record.status} />
              {!record.feedbackSubmitted ? (
                <button
                  onClick={() => navigate(`/feedback/${record.id}`)}
                  className="px-3 py-1.5 bg-primary text-white text-[10px] font-black rounded-lg hover:bg-primary-dark cursor-pointer transition-all shadow-xs"
                >
                  Leave Review
                </button>
              ) : (
                <div className="text-right">
                  <span className="text-[9px] text-emerald-600 font-extrabold block">Review Logged</span>
                  <span className="text-[10px] text-text-muted">⭐ {record.rating}.0</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
