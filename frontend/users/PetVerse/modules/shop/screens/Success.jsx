import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ShoppingBag, ArrowRight } from 'lucide-react';

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-lg mx-auto text-center space-y-6 py-12">
      <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-100 animate-bounce">
        <CheckCircle className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 block bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full w-fit mx-auto">
          ORDER SUCCESSFUL
        </span>
        <h2 className="text-xl font-extrabold text-text-dark">Order Confirmed! 🎉</h2>
        <p className="text-xs text-text-muted font-medium max-w-sm mx-auto leading-relaxed">
          Buddy's favorite items have been ordered! We are preparing the package with insulated protection.
        </p>
      </div>

      <div className="bg-pet-pink rounded-3xl p-5 border border-pet-border/60 text-xs font-semibold text-text-muted space-y-2.5 max-w-sm mx-auto text-left">
        <div className="flex justify-between">
          <span>Estimated Delivery:</span>
          <span className="text-text-dark font-extrabold">Within 24 - 48 Hours</span>
        </div>
        <div className="flex justify-between">
          <span>Carrier Partner:</span>
          <span className="text-text-dark font-extrabold">Delhivery Express</span>
        </div>
        <div className="flex justify-between border-t border-pet-border/30 pt-2.5">
          <span>Payment Status:</span>
          <span className="text-emerald-600 font-extrabold">Paid (Auto-verified)</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto">
        <button
          onClick={() => navigate('/shop/returns')}
          className="flex-1 py-3 bg-white border border-pet-border text-text-dark hover:bg-pet-sky text-xs font-bold rounded-xl transition-all cursor-pointer"
        >
          View Order History
        </button>
        <button
          onClick={() => navigate('/shop')}
          className="flex-1 py-3 bg-primary text-white hover:bg-primary-dark text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-xs"
        >
          Keep Shopping <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Success;