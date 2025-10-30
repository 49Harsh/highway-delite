'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { bookingsAPI, promoAPI } from '@/lib/api';
import Loading from '@/components/Loading';
import Navbar from '@/components/Navbar';

export default function Checkout() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [checkoutData, setCheckoutData] = useState<any>(null);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '9999999999'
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
    
    if (!agreeTerms) {
      newErrors.terms = 'You must agree to terms and conditions';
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

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!validateForm()) {
      alert('Please fill all required fields and agree to terms');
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

  const subtotal = checkoutData.price * checkoutData.numberOfPeople;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + taxes - discount;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back Button */}
        <button 
          onClick={() => router.back()} 
          className="flex items-center gap-1 text-gray-700 mb-6 hover:text-gray-900"
        >
          <span>←</span> Checkout
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Form */}
          <div className="lg:col-span-2 space-y-4">
            <form onSubmit={handleSubmit}>
              {/* Name and Email - Side by Side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Full name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-200 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-200 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="test@test.com"
                  />
                  {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Phone - Hidden field with default value */}
              <input
                type="hidden"
                value={formData.phone || '9999999999'}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />

              {/* Promo Code */}
              <div className="mb-4">
                <label className="block text-xs text-gray-500 mb-1">Promo code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    className="flex-1 px-4 py-3 bg-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder=""
                    disabled={promoApplied}
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    disabled={promoApplied}
                    className={`px-6 py-3 rounded-lg font-medium text-white ${
                      promoApplied
                        ? 'bg-green-600 cursor-not-allowed'
                        : 'bg-black hover:bg-gray-800'
                    }`}
                  >
                    {promoApplied ? '✓ Applied' : 'Apply'}
                  </button>
                </div>
                {promoError && <p className="text-red-600 text-xs mt-1">{promoError}</p>}
                {promoApplied && <p className="text-green-600 text-xs mt-1">Promo code applied!</p>}
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-2 mb-4">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-black"
                />
                <label htmlFor="terms" className="text-xs text-gray-600">
                  I agree to the terms and safety policy
                </label>
              </div>
              {errors.terms && <p className="text-red-600 text-xs mb-4">{errors.terms}</p>}
            </form>
          </div>

          {/* Right Column - Summary Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              {/* Experience Info */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-medium text-gray-900">{checkoutData.experienceTitle}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Date</span>
                  <span className="font-medium text-gray-900">{checkoutData.slotDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Time</span>
                  <span className="font-medium text-gray-900">{checkoutData.slotTime}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Qty</span>
                  <span className="font-medium text-gray-900">{checkoutData.numberOfPeople}</span>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 mb-6 pb-4 border-b">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-gray-900">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Taxes</span>
                  <span className="font-medium text-gray-900">₹{taxes}</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between text-lg font-bold mb-6">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              {/* Pay Button */}
              <button
                onClick={() => handleSubmit()}
                disabled={loading}
                type="button"
                className="w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing...' : 'Pay and Confirm'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
