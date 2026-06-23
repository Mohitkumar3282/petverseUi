import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Truck } from 'lucide-react';
import StatusBadge from '../../../shared/components/StatusBadge';

const TrackOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders } = useSelector((state) => state.shop);

  const order = orders.find((ord) => ord.id === id) || orders[0];

  if (!order) {
    return (
      <div className="p-6 text-center space-y-4">
        <h3 className="text-sm font-black text-text-dark">No Order Tracking Information Found</h3>
        <button
          onClick={() => navigate('/shop/returns')}
          className="py-2.5 px-4 bg-primary text-white rounded-xl text-xs font-bold"
        >
          View Orders
        </button>
      </div>
    );
  }

  // Visual tracking steps mapped
  const steps = [
    { name: 'Order Confirmed', desc: 'Sellers accepted your transaction request.', date: 'Today, 12:30 PM' },
    { name: 'Preparing Shipment', desc: 'Item sanitization & custom sealing in progress.', date: 'Today, 03:00 PM' },
    { name: 'In Transit', desc: 'Package departed IND Indiranagar Hub.', date: 'Pending' },
    { name: 'Out For Delivery', desc: 'Arriving at Indiranagar shortly.', date: 'Pending' }
  ];

  const getActiveIndex = (status) => {
    if (status === 'Processing') return 1;
    if (status === 'Shipped') return 2;
    if (status === 'Delivered') return 3;
    return 0; // Default confirmed
  };

  const activeIdx = getActiveIndex(order.status);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header back actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/shop/returns')}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">
            LIVE SHIPMENT MONITOR
          </span>
          <h2 className="text-xl font-extrabold text-text-dark">Track Delivery</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Left: Summary Info */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-pet-pink rounded-3xl p-5 border border-pet-border/60 space-y-4 shadow-xs">
            <div className="flex justify-between items-center border-b border-pet-border/40 pb-3">
              <div>
                <span className="text-[9px] text-text-muted block">CARRIER</span>
                <span className="text-xs font-black text-text-dark">{order.carrier}</span>
              </div>
              <StatusBadge status={order.status} />
            </div>

            <div className="space-y-3.5 text-xs">
              <div>
                <span className="text-[9px] text-text-muted block font-black uppercase">Tracking ID</span>
                <span className="font-extrabold text-text-dark select-all">{order.trackingNumber}</span>
              </div>
              <div>
                <span className="text-[9px] text-text-muted block font-black uppercase">Destination Address</span>
                <p className="font-bold text-text-dark leading-snug mt-0.5">
                  Flat 402, Pet Paradise, Indiranagar, Bengaluru - 560038
                </p>
              </div>
            </div>

            {/* Simulated courier contact details */}
            <div className="flex justify-between items-center bg-white/40 p-3 rounded-2xl border border-pet-border/30 text-xs">
              <div className="flex gap-2 items-center">
                <div className="w-8 h-8 rounded-full bg-pet-sky flex items-center justify-center text-lg shrink-0">
                  🛵
                </div>
                <div>
                  <h5 className="font-extrabold text-text-dark">Rajesh Kumar</h5>
                  <span className="text-[9px] text-text-muted font-bold block">Delivery Agent</span>
                </div>
              </div>
              <a
                href="tel:+919876543210"
                className="p-2 bg-white hover:bg-pet-sky text-text-dark rounded-lg border border-pet-border/60 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Timeline Tracker */}
        <div className="md:col-span-2 bg-white p-6 rounded-3xl border border-pet-border/60 shadow-xs space-y-6">
          <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider">
            Tracking History
          </h3>

          <div className="space-y-6 relative pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-pet-border/60">
            {steps.map((step, idx) => {
              const isDone = idx <= activeIdx;
              const isCurrent = idx === activeIdx;

              return (
                <div key={step.name} className="relative space-y-0.5">
                  <span
                    className={`absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center text-[7px] font-black transition-all ${
                      isCurrent
                        ? 'border-primary bg-white ring-4 ring-teal-50 scale-110 text-primary'
                        : isDone
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-600'
                        : 'border-pet-border bg-white text-text-muted'
                    }`}
                  >
                    {isDone && '✓'}
                  </span>
                  <div className="flex justify-between items-baseline">
                    <h4
                      className={`text-xs font-black ${
                        isCurrent ? 'text-primary' : isDone ? 'text-text-dark' : 'text-text-muted'
                      }`}
                    >
                      {step.name}
                    </h4>
                    <span className="text-[9px] text-text-muted font-semibold">{step.date}</span>
                  </div>
                  <p className="text-[10px] text-text-muted font-medium leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;