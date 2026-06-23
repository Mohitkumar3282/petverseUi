import { createSlice } from '@reduxjs/toolkit';

const mockEvents = [
  {
    id: 'evt-301',
    name: 'Pet Birthday Bash Extravaganza',
    category: 'Pet Birthday',
    date: '2026-07-05',
    time: '04:00 PM - 07:00 PM',
    location: 'Cubbon Park Dog Park, Bengaluru',
    fee: 250,
    rating: 4.9,
    image: '🎂',
    description: 'Throw the ultimate birthday celebration for your dog! Includes play zone access, complimentary doggie cupcakes, photo booths, and socializing sessions.',
    vendors: {
      decoration: { name: 'Paws & Balloons Co.', price: 1500 },
      cake: { name: 'The Barkery (Grain-Free Honey Cake)', price: 800 },
      photography: { name: 'ShutterPup Studio', price: 2000 },
      grooming: { name: 'Sparkle Pup Spa', price: 1200 },
      costumes: { name: 'Dapper Dog Outfitters', price: 600 }
    }
  },
  {
    id: 'evt-302',
    name: 'Obedience & Behavior Training Camp',
    category: 'Training Camp',
    date: '2026-06-28',
    time: '09:00 AM - 12:00 PM',
    location: 'K9 Academy, Sarjapur Road',
    fee: 1200,
    rating: 4.8,
    image: '🦮',
    description: 'Professional positive-reinforcement training session led by certified handlers. Solves leash pulling, excessive barking, and recall challenges.',
    vendors: {
      photography: { name: 'K9 Lens', price: 1500 },
      costumes: { name: 'Training Harness Fitters', price: 900 }
    }
  },
  {
    id: 'evt-303',
    name: 'Mega Adoption & Foster Meetup',
    category: 'Adoption Event',
    date: '2026-07-12',
    time: '11:00 AM - 04:00 PM',
    location: 'CARE Animal Shelter, Jayanagar',
    fee: 0,
    rating: 5.0,
    image: '❤️',
    description: 'Find your new best friend! Meet over 50+ lovable puppies and kittens looking for their forever homes. Adoption counseling and starter kits provided free.',
    vendors: {
      photography: { name: 'Rescue Photo Project', price: 500 }
    }
  },
  {
    id: 'evt-304',
    name: 'State Agility & Obstacle Competition',
    category: 'Competition',
    date: '2026-07-19',
    time: '08:00 AM - 02:00 PM',
    location: 'HAL Sports Ground, Indiranagar',
    fee: 500,
    rating: 4.7,
    image: '🏆',
    description: "Test your pet's speed and skill in our annual obstacle race! Trophies, cash prizes, and sponsor goodies for top performers across weight categories.",
    vendors: {
      grooming: { name: 'Pro Groomer Prep', price: 1000 },
      photography: { name: 'ActionPup Media', price: 2500 }
    }
  },
  {
    id: 'evt-305',
    name: 'Indie Dog Social Mixer',
    category: 'Social Meetup',
    date: '2026-07-26',
    time: '05:00 PM - 07:00 PM',
    location: "Ella's Pet Cafe, HSR Layout",
    fee: 150,
    rating: 4.9,
    image: '🐕',
    description: 'A special community meetup for Indie dog owners to exchange tips, play games, and let their pets socialize in a safe, leash-free environment.',
    vendors: {
      cake: { name: 'Indie Treats (Peanut Butter Cups)', price: 400 },
      decoration: { name: 'EcoPaws Bunting', price: 500 }
    }
  }
];

const initialState = {
  events: mockEvents,
  bookings: [
    {
      id: 'BKG-99231',
      event: mockEvents[0],
      date: '2026-07-05',
      timeSlot: '04:00 PM - 07:00 PM',
      addons: ['cake', 'photography'],
      subtotal: 250 + 800 + 2000,
      total: 3050,
      qrCode: 'PETVERSE_BKG_99231_QR_CODE_SUCCESS',
      status: 'Confirmed'
    }
  ]
};

const eventSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    bookEvent: (state, action) => {
      const { eventId, timeSlot, date, selectedAddons, addonTotal } = action.payload;
      const eventObj = state.events.find(e => e.id === eventId);
      
      const subtotal = eventObj.fee + addonTotal;
      const total = subtotal;

      const newBooking = {
        id: 'BKG-' + Math.floor(10000 + Math.random() * 90000),
        event: eventObj,
        date,
        timeSlot,
        addons: selectedAddons,
        subtotal,
        total,
        qrCode: 'PETVERSE_BKG_' + Math.floor(10000 + Math.random() * 90000) + '_QR_CODE',
        status: 'Confirmed'
      };

      state.bookings.unshift(newBooking);
    },
    cancelEventBooking: (state, action) => {
      const bkgId = action.payload;
      const bkg = state.bookings.find(b => b.id === bkgId);
      if (bkg) {
        bkg.status = 'Cancelled';
      }
    }
  }
});

export const { bookEvent, cancelEventBooking } = eventSlice.actions;

export default eventSlice.reducer;
