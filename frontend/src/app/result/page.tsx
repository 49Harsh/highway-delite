'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Booking } from '@/types';

export default function Result() {
  const router = useRouter();
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const data = sessionStorage.getItem('bookingResult');
    if (!data) {
      router.push('/');
      return;
    }
    setResult(JSON.parse(data));
    // Clear the result from session storage after reading
    sessionStorage.removeItem('bookingResult');
  }, []);

  if (!result) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (result.success) {
    const booking: Booking = result.booking;
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full">
          <div className="card p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h1>
            <p className="text-gray-600 mb-8">
              Your booking has been successfully confirmed. We've sent a confirmation email to{' '}
              <span className="font-medium text-gray-900">{booking.customerInfo.email}</span>
            </p>
            
            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-8">
              <p className="text-sm text-gray-600 mb-2">Booking Reference</p>
              <p className="text-3xl font-bold text-blue-600 tracking-wider">{booking.bookingReference}</p>
              <p className="text-sm text-gray-600 mt-4">Please save this reference number for your records</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6 text-left mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Booking Details</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Name:</span>
                  <span className="font-medium text-gray-900">{booking.customerInfo.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium text-gray-900">{booking.customerInfo.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phone:</span>
                  <span className="font-medium text-gray-900">{booking.customerInfo.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Number of People:</span>
                  <span className="font-medium text-gray-900">{booking.numberOfPeople}</span>
                </div>
                
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium text-gray-900">₹{booking.totalAmount}</span>
                  </div>
                  {booking.discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({booking.promoCode}):</span>
                      <span>-₹{booking.discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold text-gray-900 mt-2">
                    <span>Total Paid:</span>
                    <span>₹{booking.finalAmount}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <button
                onClick={() => router.push('/')}
                className="btn-primary w-full"
              >
                Browse More Experiences
              </button>
              <button
                onClick={() => window.print()}
                className="btn-secondary w-full"
              >
                Print Confirmation
              </button>
            </div>
          </div>
          
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> You will receive a confirmation email shortly with all the details. 
              Please arrive 15 minutes before your scheduled time.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <div className="card p-8 text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Booking Failed</h1>
          <p className="text-gray-600 mb-8">{result.message}</p>
          
          <div className="space-y-4">
            <button
              onClick={() => router.push('/')}
              className="btn-primary w-full"
            >
              Try Again
            </button>
            <button
              onClick={() => router.push('/')}
              className="btn-secondary w-full"
            >
              Back to Home
            </button>
          </div>
        </div>
        
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            If you continue to experience issues, please contact our support team for assistance.
          </p>
        </div>
      </div>
    </div>
  );
}
