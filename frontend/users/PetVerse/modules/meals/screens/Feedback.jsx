import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { submitFeedback } from '../../../store/mealSlice';
import RatingStars from '../../../shared/components/RatingStars';

const Feedback = () => {
  const { deliveryId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      dispatch(submitFeedback({ deliveryId, rating, comments }));
      setSubmitting(false);
      navigate('/history');
    }, 1000);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button 
          onClick={() => navigate('/history')}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">Review Submission</span>
          <h2 className="text-xl font-extrabold text-text-dark">Order Review</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-5">
        <div className="space-y-2">
          <label className="text-[10px] text-text-muted font-black uppercase tracking-wider block">Star Rating</label>
          <div className="flex gap-1.5 items-center">
            {[1, 2, 3, 4, 5].map(val => (
              <button
                key={val}
                type="button"
                onClick={() => setRating(val)}
                className="text-2xl cursor-pointer hover:scale-110 transition-transform"
              >
                {val <= rating ? '⭐' : '☆'}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-text-muted font-black uppercase block">Feedback Comments</label>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Tell us what Buddy loved about this fresh food shipment..."
            rows="4"
            className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream focus:outline-none resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white rounded-xl text-[10px] font-black shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all"
        >
          <Send className="w-4 h-4" /> Submit Feedback Review
        </button>
      </form>
    </div>
  );
};

export default Feedback;
