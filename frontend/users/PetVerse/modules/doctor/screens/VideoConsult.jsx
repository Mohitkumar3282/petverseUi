import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Send, PhoneOff, Video, VideoOff, Mic, MicOff, AlertCircle } from 'lucide-react';
import { sendChatMessage, endConsultation } from '../../../store/doctorSlice';

const VideoConsult = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const activeConsultation = useSelector((state) => state.doctor.activeConsultation);

  const [message, setMessage] = useState('');
  const [micActive, setMicActive] = useState(true);
  const [cameraActive, setCameraActive] = useState(true);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Scroll chats to bottom
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeConsultation.chatMessages]);

  if (!activeConsultation.inSession || !activeConsultation.doctor) {
    return (
      <div className="p-6 text-center space-y-4 max-w-lg mx-auto">
        <AlertCircle className="w-12 h-12 text-text-muted/40 mx-auto" />
        <h3 className="text-sm font-black text-text-dark">No Active Video Consultation Session</h3>
        <p className="text-[10px] text-text-muted font-bold">
          Start an online consultation from the doctor directory to join the call room.
        </p>
        <button
          onClick={() => navigate('/doctor')}
          className="py-2.5 px-4 bg-primary text-white rounded-xl text-xs font-bold"
        >
          Go to Discovery
        </button>
      </div>
    );
  }

  const { doctor, chatMessages } = activeConsultation;

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Dispatch user message
    dispatch(sendChatMessage({ sender: 'user', text: message }));
    setMessage('');

    // Trigger mock doctor reply
    setTimeout(() => {
      let doctorText = 'I am adding this medication to Buddy\'s records. Please apply Otomax drops daily.';
      if (message.toLowerCase().includes('scratching') || message.toLowerCase().includes('ear')) {
        doctorText = 'Ear scratching is typical of mites or chicken allergies. Let\'s schedule ear swab drops.';
      } else if (message.toLowerCase().includes('vomit') || message.toLowerCase().includes('food')) {
        doctorText = 'Avoid dry food for 24 hours. Feed small curd-rice portions and monitor hydration.';
      }
      dispatch(sendChatMessage({ sender: 'doctor', text: doctorText }));
    }, 1500);
  };

  const handleEndCall = () => {
    if (window.confirm('Are you sure you want to end this video call session?')) {
      dispatch(endConsultation());
      navigate('/doctor');
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header bar */}
      <div className="flex justify-between items-center bg-white p-4 rounded-3xl border border-pet-border/60 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pet-pink flex items-center justify-center text-2xl select-none">
            👩‍⚕️
          </div>
          <div>
            <div className="flex items-center gap-1">
              <h3 className="text-xs font-black text-text-dark">{doctor.name}</h3>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <span className="text-[10px] text-primary font-black uppercase block mt-0.5">
              {doctor.specialty} • Active Session
            </span>
          </div>
        </div>
        <span className="text-[10px] text-text-muted font-bold">Session ID: {activeConsultation.sessionId}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Left Column: Big Webcam video feeds grid */}
        <div className="lg:col-span-2 space-y-4 flex flex-col justify-between">
          <div className="relative bg-text-dark rounded-3xl h-[420px] overflow-hidden border border-pet-border/40 shadow-md">
            {/* Doctor Webcam feed mockup */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center space-y-3 z-0">
              {cameraActive ? (
                <>
                  <span className="text-8xl select-none animate-bounce-slow">{doctor.image}</span>
                  <div className="bg-black/35 backdrop-blur-xs py-1 px-3.5 rounded-full text-white text-[10px] font-black uppercase tracking-wider">
                    {doctor.name} (VET STREAM)
                  </div>
                </>
              ) : (
                <div className="text-center space-y-2">
                  <VideoOff className="w-12 h-12 text-gray-500 mx-auto" />
                  <span className="text-xs text-gray-400 font-bold block">Doctor paused video stream</span>
                </div>
              )}
            </div>

            {/* PIP User/Pet Webcam feed mockup */}
            <div className="absolute bottom-4 right-4 w-32 h-40 bg-white/10 backdrop-blur-md rounded-2xl border-2 border-white/20 overflow-hidden flex flex-col items-center justify-center z-10 shadow-lg">
              <span className="text-4xl select-none">🐶</span>
              <span className="text-[8px] font-black text-white/90 uppercase tracking-widest mt-2">
                Buddy (PIP)
              </span>
            </div>

            {/* Video Controls overlay */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-3 bg-black/60 backdrop-blur-md py-2.5 px-6 rounded-2xl border border-white/10 z-10">
              {/* Toggle Mic */}
              <button
                onClick={() => setMicActive(!micActive)}
                className={`p-2.5 rounded-xl cursor-pointer transition-colors ${
                  micActive ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-red-500 text-white'
                }`}
              >
                {micActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>

              {/* Toggle Camera */}
              <button
                onClick={() => setCameraActive(!cameraActive)}
                className={`p-2.5 rounded-xl cursor-pointer transition-colors ${
                  cameraActive ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-red-500 text-white'
                }`}
              >
                {cameraActive ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
              </button>

              {/* End Call */}
              <button
                onClick={handleEndCall}
                className="p-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1 font-bold"
              >
                <PhoneOff className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Chat board / Prescription records */}
        <div className="bg-white rounded-3xl border border-pet-border/60 shadow-xs flex flex-col h-[420px]">
          {/* Chat board header */}
          <div className="p-4 border-b border-pet-border/40 shrink-0">
            <h4 className="text-xs font-black text-text-dark uppercase tracking-wider">
              Consultation Chat Log
            </h4>
          </div>

          {/* Chat messages viewport */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin">
            {chatMessages.map((msg, idx) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={idx}
                  className={`flex flex-col max-w-[80%] ${
                    isUser ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                >
                  <div
                    className={`p-3 rounded-2xl text-xs font-bold leading-relaxed ${
                      isUser
                        ? 'bg-primary text-white rounded-tr-none'
                        : 'bg-pet-pink text-text-dark border border-pet-border/45 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[8px] text-text-muted mt-0.5 font-semibold">{msg.time}</span>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Message input area */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 border-t border-pet-border/30 flex gap-2 shrink-0 bg-pet-cream/35 rounded-b-3xl"
          >
            <input
              type="text"
              placeholder="Describe Buddy's scratching, diet, health status..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 pl-4 pr-2 py-2.5 bg-white border border-pet-border text-xs font-semibold text-text-dark rounded-xl focus:outline-none placeholder-text-muted/65"
            />
            <button
              type="submit"
              className="p-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VideoConsult;