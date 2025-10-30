'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Booking } from '@/types';
import Navbar from '@/components/Navbar';

export default function Result() {
  const router = useRouter();
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const data = sessionStorage.getItem('bookingResult');
    if (!data) {
      router.push('/');
      return;
    }
    const parsedData = JSON.parse(data);
    setResult(parsedData);
    setIsLoading(false);
  }, [router]);

  const handleBackToHome = () => {
    sessionStorage.removeItem('bookingResult');
    router.push('/');
  };

  if (isLoading || !result) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (result.success) {
    const booking: Booking = result.booking;
    
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <div className="flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full text-center">
            {/* Green Check Icon */}
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-900 mb-3">Booking Confirmed</h1>
            
            {/* Reference ID */}
            <p className="text-gray-600 mb-8">
              Ref ID: <span className="font-medium text-gray-900">{booking.bookingReference}</span>
            </p>
            
            {/* Back to Home Button */}
            <button
              onClick={handleBackToHome}
              className="px-8 py-3 bg-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-400 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full text-center">
          {/* Red X Icon */}
          <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Booking Failed</h1>
          
          {/* Error Message */}
          <p className="text-gray-600 mb-8">{result.message}</p>
          
          {/* Back to Home Button */}
          <button
            onClick={handleBackToHome}
            className="px-8 py-3 bg-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-400 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
