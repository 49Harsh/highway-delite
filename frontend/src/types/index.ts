export interface Experience {
  _id: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  images: string[];
  location: string;
  category: string;
  duration: string;
  rating: number;
  reviewCount: number;
  basePrice: number;
  highlights: string[];
  included: string[];
  requirements: string[];
  slots: Slot[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Slot {
  _id: string;
  date: string;
  startTime: string;
  endTime: string;
  availableSpots: number;
  totalSpots: number;
  price: number;
}

export interface BookingData {
  experienceId: string;
  slotId: string;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
  };
  numberOfPeople: number;
  promoCode?: string;
}

export interface Booking {
  _id: string;
  experienceId: string;
  slotId: string;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
  };
  numberOfPeople: number;
  totalAmount: number;
  promoCode?: string;
  discount: number;
  finalAmount: number;
  status: string;
  bookingReference: string;
  createdAt: string;
  updatedAt: string;
}

export interface PromoValidation {
  code: string;
  description: string;
  discount: number;
  finalAmount: number;
}
