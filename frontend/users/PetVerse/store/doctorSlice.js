import { createSlice } from '@reduxjs/toolkit';

const mockDoctors = [
  {
    id: 'doc-201',
    name: 'Dr. Ananya Sharma',
    specialty: 'General Practitioner',
    rating: 4.9,
    reviewsCount: 142,
    experience: '8 Years',
    fee: 600,
    online: true,
    verified: true,
    availableSlots: ['09:30 AM', '11:00 AM', '04:30 PM', '06:00 PM'],
    image: '👩‍⚕️',
    hospital: 'Clover Pet Clinic, Indiranagar',
    education: 'BVSc & AH - Veterinary Science',
    bio: 'Specializes in comprehensive canine and feline general medicine. Focuses on preventative care, dermatology, and gastrointestinal diagnostics.'
  },
  {
    id: 'doc-202',
    name: 'Dr. Vikram Malhotra',
    specialty: 'Veterinary Surgeon',
    rating: 4.8,
    reviewsCount: 95,
    experience: '12 Years',
    fee: 900,
    online: true,
    verified: true,
    availableSlots: ['10:00 AM', '12:30 PM', '03:00 PM', '05:30 PM'],
    image: '👨‍⚕️',
    hospital: 'Apex Pet Specialty Hospital, Koramangala',
    education: 'MVSc - Surgery & Radiology',
    bio: 'Senior soft-tissue and orthopedic veterinary surgeon. Expert in fracture repairs, abdominal surgeries, and minimally invasive laparoscopy.'
  },
  {
    id: 'doc-203',
    name: 'Dr. Rohit Verma',
    specialty: 'Veterinary Nutritionist',
    rating: 4.9,
    reviewsCount: 88,
    experience: '6 Years',
    fee: 500,
    online: false,
    verified: true,
    availableSlots: ['11:30 AM', '02:30 PM', '04:00 PM'],
    image: '👨‍⚕️',
    hospital: 'Nourish Pet Care, HSR Layout',
    education: 'MVSc - Animal Nutrition',
    bio: 'Dedicated to helping pet owners design balanced home-cooked diets and custom raw food protocols. Advises on kidney, liver, and obesity disease care.'
  },
  {
    id: 'doc-204',
    name: 'Dr. Simran Kaur',
    specialty: 'Dermatologist',
    rating: 4.7,
    reviewsCount: 64,
    experience: '7 Years',
    fee: 700,
    online: true,
    verified: false,
    availableSlots: ['09:00 AM', '10:30 AM', '01:30 PM', '05:00 PM'],
    image: '👩‍⚕️',
    hospital: 'FurCare Skin Clinic, Whitefield',
    education: 'BVSc & AH, PG Dip. Dermatology',
    bio: 'Expertise in resolving chronic pet skin allergies, ear infections, autoimmune skin disorders, and flea-allergy dermatitis.'
  }
];

const initialState = {
  doctors: mockDoctors,
  appointments: [
    {
      id: 'APT-11202',
      doctor: mockDoctors[0],
      type: 'Video Consultation',
      date: '2026-06-25',
      time: '11:00 AM',
      status: 'Confirmed', // Confirmed, Completed, Cancelled
      notes: 'Buddy has been scratching his ears frequently.',
      prescription: {
        medicines: [
          { name: 'Otomax Ear Drops', dosage: '3 drops in each ear daily', duration: '7 days' },
          { name: 'Cetirizine (10mg)', dosage: 'Half tablet once daily', duration: '5 days' }
        ],
        notes: 'Keep ears dry. Avoid chicken protein for 2 weeks.',
        date: '2026-06-25'
      }
    }
  ],
  vaccinations: [
    { id: 'vac-1', petName: 'Buddy', name: 'Rabies Vaccine (Anti-Rabies)', dateGiven: '2026-01-10', dateDue: '2027-01-10', status: 'Active' },
    { id: 'vac-2', petName: 'Buddy', name: 'DHPP (Distemper, Hepatitis, Parvovirus)', dateGiven: '2026-03-15', dateDue: '2027-03-15', status: 'Active' },
    { id: 'vac-3', petName: 'Buddy', name: 'Leptospirosis Preventative', dateGiven: '2025-06-20', dateDue: '2026-06-20', status: 'Overdue' }
  ],
  medicalHistory: [
    {
      id: 'med-1',
      date: '2026-03-10',
      petName: 'Buddy',
      illness: 'Acute Gastroenteritis',
      treatment: 'Fluid therapy, anti-emetic injection, and bland prescription diet.',
      doctorName: 'Dr. Ananya Sharma',
      prescriptionText: 'Secnidazole (100mg) for 3 days, feed curd-rice.'
    }
  ],
  activeConsultation: {
    inSession: false,
    sessionId: null,
    doctor: null,
    chatMessages: [
      { sender: 'doctor', text: 'Hello! I am Dr. Ananya. Please tell me what symptoms Buddy is showing.', time: '11:00 AM' }
    ],
    notes: ''
  }
};

const doctorSlice = createSlice({
  name: 'doctor',
  initialState,
  reducers: {
    bookAppointment: (state, action) => {
      const { doctorId, type, date, time, notes } = action.payload;
      const doctorObj = state.doctors.find(doc => doc.id === doctorId);
      
      const newApt = {
        id: 'APT-' + Math.floor(10000 + Math.random() * 90000),
        doctor: doctorObj,
        type,
        date,
        time,
        status: 'Confirmed',
        notes
      };

      state.appointments.unshift(newApt);
    },
    cancelAppointment: (state, action) => {
      const aptId = action.payload;
      const apt = state.appointments.find(a => a.id === aptId);
      if (apt) {
        apt.status = 'Cancelled';
      }
    },
    startConsultation: (state, action) => {
      const doctorId = action.payload;
      const doctorObj = state.doctors.find(doc => doc.id === doctorId);
      state.activeConsultation = {
        inSession: true,
        sessionId: 'SES-' + Math.floor(10000 + Math.random() * 90000),
        doctor: doctorObj,
        chatMessages: [
          { sender: 'doctor', text: `Hi there! I am ${doctorObj.name}. Let me check Buddy's health profile.`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
        ],
        notes: ''
      };
    },
    sendChatMessage: (state, action) => {
      const { sender, text } = action.payload;
      state.activeConsultation.chatMessages.push({
        sender,
        text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    },
    endConsultation: (state) => {
      state.activeConsultation.inSession = false;
      state.activeConsultation.sessionId = null;
      state.activeConsultation.doctor = null;
    },
    addVaccinationRecord: (state, action) => {
      state.vaccinations.push({
        id: 'vac-' + Math.floor(10000 + Math.random() * 90000),
        ...action.payload,
        status: 'Active'
      });
    }
  }
});

export const {
  bookAppointment, cancelAppointment, startConsultation,
  sendChatMessage, endConsultation, addVaccinationRecord
} = doctorSlice.actions;

export default doctorSlice.reducer;
