import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, AlertCircle, ShoppingBag } from 'lucide-react';
import { requestReturn } from '../../../store/shopSlice';
import StatusBadge from '../../../shared/components/StatusBadge';

const Returns = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { orders } = useSelector((state) => state.shop);

  const [activeReturnId, setActiveReturnId] = useState(null);
  const [returnReason, setReturnReason] = useState('');

  const handleReturnSubmit = (orderId) => {
    if (!returnReason.trim()) {
      alert('Please specify a reason for returning this item.');
      return;
    }
    dispatch(requestReturn({ orderId, reason: returnReason }));
    setActiveReturnId(null);
    setReturnReason('');
    alert('Return request filed successfully! Payout is processing.');
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header Navigate */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/shop')}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">
            ORDER LOGS & RETURNS
          </span>
          <h2 className="text-xl font-extrabold text-text-dark">Order History</h2>
        </div>
      </div>

      {orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-3xl p-5 border border-pet-border/60 shadow-xs space-y-4"
            >
              {/* Order Info & Status */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-pet-border/30 pb-3">
                <div className="space-y-0.5">
                  <span className="text-[9px] text-text-muted font-bold block uppercase">
                    Order Placed: {order.date}
                  </span>
                  <h4 className="text-xs font-black text-text-dark">ID: {order.id}</h4>
                </div>
                <div className="flex gap-2 items-center">
                  <StatusBadge status={order.status} />
                  {order.refundStatus !== 'none' && (
                    <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Refund: {order.refundStatus}
                    </span>
                  )}
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-2">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center text-[10px] font-bold text-text-dark bg-pet-cream/35 p-2.5 rounded-xl border border-pet-border/20"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg select-none">{item.image}</span>
                      <div>
                        <span>{item.name}</span>
                        {item.autoship && (
                          <span className="text-[8px] font-extrabold text-orange-600 bg-orange-50 border border-orange-200 px-1 rounded ml-1 uppercase">
                            Autoship
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-text-muted">
                      Qty: {item.qty} • ₹{item.autoship ? item.autoshipPrice : item.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* Invoice Breakdown */}
              <div className="flex flex-wrap gap-4 items-center justify-between text-xs border-t border-pet-border/30 pt-3.5">
                <div className="space-y-0.5 font-bold text-text-muted">
                  <span>Subtotal: ₹{order.subtotal} • Delivery: ₹{order.deliveryCharge}</span>
                  <span className="block text-text-dark text-[11px] font-extrabold">
                    Grand Total Paid: <span className="text-primary font-black">₹{order.total}</span>
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/shop/track/${order.id}`)}
                    className="py-2 px-4 bg-pet-cream border border-pet-border text-text-dark hover:bg-pet-sky hover:text-primary rounded-xl text-[10px] font-black cursor-pointer transition-all"
                  >
                    Track Shipment
                  </button>

                  {order.status === 'Delivered' && !order.returnRequested && (
                    <button
                      onClick={() => setActiveReturnId(order.id)}
                      className="py-2 px-4 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-xl text-[10px] font-black cursor-pointer transition-all"
                    >
                      File Return Request
                    </button>
                  )}
                </div>
              </div>

              {/* Return Filing Input Panel */}
              {activeReturnId === order.id && (
                <div className="bg-red-50/50 p-4 rounded-2xl border border-red-100/60 space-y-3 mt-3 animate-fade-in">
                  <div className="flex gap-1.5 items-center text-[10px] text-red-800 font-extrabold">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>PLEASE CHOOSE A RETURN REASON</span>
                  </div>
                  <textarea
                    placeholder="Tell us what went wrong (e.g. Pet didn't like flavor, damaged box)..."
                    value={returnReason}
                    onChange={(e) => setReturnReason(e.target.value)}
                    rows="2.5"
                    className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-red-200 bg-white focus:outline-none focus:ring-1 focus:ring-red-400 resize-none"
                  />
                  <div className="flex justify-end gap-2 text-[10px] font-bold">
                    <button
                      onClick={() => {
                        setActiveReturnId(null);
                        setReturnReason('');
                      }}
                      className="px-3 py-1.5 bg-white border border-pet-border rounded-lg text-text-muted"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleReturnSubmit(order.id)}
                      className="px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 cursor-pointer"
                    >
                      Submit Return
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="p-6">
          <ShoppingBag className="w-12 h-12 text-text-muted/40 mx-auto" />
          <p className="text-center text-xs text-text-muted font-bold mt-3">No orders placed yet.</p>
        </div>
      )}
    </div>
  );
};

export default Returns;