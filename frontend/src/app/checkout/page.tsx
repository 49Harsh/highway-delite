'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { bookingsAPI, promoAPI } from '@/lib/api';
import Loading from '@/components/Loading';

export default function Checkout() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [checkoutData, setCheckoutData] = useState<any>(null);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  
  const [errors, setErrors] = useState<any>({});

  useEffect(() => {
    const data = sessionStorage.getItem('checkoutData');
    if (!data) {
      router.push('/');
      return;
    }
    setCheckoutData(JSON.parse(data));
  }, []);

  const validateForm = () => {
    const newErrors: any = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[^0-9]/g, ''))) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) {
      setPromoError('Please enter a promo code');
      return;
    }
    
    try {
      setPromoError('');
      const totalAmount = checkoutData.price * checkoutData.numberOfPeople;
      const response = await promoAPI.validate(promoCode, totalAmount);
      
      setDiscount(response.data.data.discount);
      setPromoApplied(true);
      setPromoError('');
    } catch (err: any) {
      setPromoError(err.response?.data?.message || 'Invalid promo code');
      setPromoApplied(false);
      setDiscount(0);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      setLoading(true);
      
      const bookingData = {
        experienceId: checkoutData.experienceId,
        slotId: checkoutData.slotId,
        customerInfo: formData,
        numberOfPeople: checkoutData.numberOfPeople,
        promoCode: promoApplied ? promoCode : undefined
      };
      
      const response = await bookingsAPI.create(bookingData);
      
      // Store booking result in session storage
      sessionStorage.setItem('bookingResult', JSON.stringify({
        success: true,
        booking: response.data.data
      }));
      
      // Clear checkout data
      sessionStorage.removeItem('checkoutData');
      
      router.push('/result');
    } catch (err: any) {
      sessionStorage.setItem('bookingResult', JSON.stringify({
        success: false,
        message: err.response?.data?.message || 'Booking failed. Please try again.'
      }));
      router.push('/result');
    } finally {
      setLoading(false);
    }
  };

  if (!checkoutData) {
    return <Loading />;
  }

  const totalAmount = checkoutData.price * checkoutData.numberOfPeople;
  const finalAmount = totalAmount - discount;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="card p-6 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Your Information</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
                  placeholder="+91 9876543210"
                />
                {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
              </div>
              
              <div className="pt-4">
                <button type="submit" disabled={loading} className="btn-primary w-full">
                  {loading ? 'Processing...' : 'Complete Booking'}
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 space-y-4 sticky top-8">
              <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>
              
              <div className="border-t pt-4">
                <h3 className="font-semibold text-gray-900 mb-2">{checkoutData.experienceTitle}</h3>
                <p className="text-sm text-gray-600">📅 {checkoutData.slotDate}</p>
                <p className="text-sm text-gray-600">🕐 {checkoutData.slotTime}</p>
                <p className="text-sm text-gray-600">👥 {checkoutData.numberOfPeople} {checkoutData.numberOfPeople === 1 ? 'person' : 'people'}</p>
              </div>
              
              <div className="border-t pt-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">Subtotal</span>
                  <span className="font-medium">₹{totalAmount}</span>
                </div>
                
                {promoApplied && discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({promoCode})</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                
                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>₹{finalAmount}</span>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Promo Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    className="input-field flex-1"
                    placeholder="SAVE10"
                    disabled={promoApplied}
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    disabled={promoApplied}
                    className={`px-4 py-2 rounded-lg font-medium ${
                      promoApplied
                        ? 'bg-green-600 text-white cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {promoApplied ? '✓ Applied' : 'Apply'}
                  </button>
                </div>
                {promoError && <p className="text-red-600 text-sm mt-1">{promoError}</p>}
                {promoApplied && <p className="text-green-600 text-sm mt-1">Promo code applied successfully!</p>}
                
                <div className="mt-4 text-sm text-gray-600">
                  <p className="font-medium mb-1">Available promo codes:</p>
                  <ul className="space-y-1">
                    <li>• SAVE10 - 10% off</li>
                    <li>• FLAT100 - ₹100 off</li>
                    <li>• WELCOME20 - 20% off</li>
                    <li>• SUMMER15 - 15% off</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
