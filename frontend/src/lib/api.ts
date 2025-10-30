import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Experience APIs
export const experiencesAPI = {
  getAll: (params?: { category?: string; minPrice?: number; maxPrice?: number; search?: string }) => 
    api.get('/experiences', { params }),
  
  getById: (id: string) => 
    api.get(`/experiences/${id}`),
};

// Booking APIs
export const bookingsAPI = {
  create: (data: {
    experienceId: string;
    slotId: string;
    customerInfo: {
      name: string;
      email: string;
      phone: string;
    };
    numberOfPeople: number;
    promoCode?: string;
  }) => api.post('/bookings', data),
};

// Promo APIs
export const promoAPI = {
  validate: (promoCode: string, amount: number) => 
    api.post('/promo/validate', { promoCode, amount }),
};
