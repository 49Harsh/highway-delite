'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { experiencesAPI } from '@/lib/api';
import { Experience, Slot } from '@/types';
import Loading from '@/components/Loading';
import Navbar from '@/components/Navbar';

export default function ExperienceDetails({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const resolvedParams = use(params);
  const [experience, setExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchExperience();
  }, []);

  const fetchExperience = async () => {
    try {
      const response = await experiencesAPI.getById(resolvedParams.id);
      setExperience(response.data.data);
      // Auto-select first available slot
      if (response.data.data.slots.length > 0) {
        setSelectedSlot(response.data.data.slots[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = () => {
    if (!selectedSlot) {
      alert('Please select a date and time');
      return;
    }

    const checkoutData = {
      experienceId: resolvedParams.id,
      slotId: selectedSlot._id,
      numberOfPeople: quantity,
      experienceTitle: experience?.title,
      slotDate: formatDateShort(selectedSlot.date),
      slotTime: `${selectedSlot.startTime} - ${selectedSlot.endTime}`,
      price: selectedSlot.price
    };

    sessionStorage.setItem('checkoutData', JSON.stringify(checkoutData));
    router.push('/checkout');
  };

  if (loading) return <Loading />;
  if (!experience) return <div>Not found</div>;

  const subtotal = (selectedSlot?.price || experience.basePrice) * quantity;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + taxes;

  const formatDateShort = (dateString: string) => {
    const date = new Date(dateString);
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const day = date.getDate();
    return `${month} ${day}`;
  };

  // Get unique dates from slots
  const uniqueDates = [...new Map(
    experience.slots.map(slot => [new Date(slot.date).toDateString(), slot])
  ).values()].slice(0, 5);

  // Get slots for selected date
  const selectedDateStr = selectedSlot ? new Date(selectedSlot.date).toDateString() : '';
  const slotsForSelectedDate = experience.slots.filter(
    slot => new Date(slot.date).toDateString() === selectedDateStr
  );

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
          <span>←</span> Details
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Image and Details */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <div className="relative h-80 rounded-lg overflow-hidden mb-6">
              <Image 
                src={experience.image} 
                alt={experience.title} 
                fill 
                className="object-cover"
                priority
              />
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {experience.title}
            </h1>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              {experience.description}
            </p>

            {/* Choose date */}
            <div className="mb-6">
              <h3 className="text-base font-semibold mb-3">Choose date</h3>
              <div className="flex flex-wrap gap-2">
                {uniqueDates.map((slot, idx) => {
                  const dateStr = new Date(slot.date).toDateString();
                  const isSelected = selectedSlot && new Date(selectedSlot.date).toDateString() === dateStr;
                  
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-4 py-2 rounded-md border text-sm font-medium transition-colors ${
                        isSelected
                          ? 'bg-yellow-400 border-yellow-400 text-black'
                          : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {formatDateShort(slot.date)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Choose time */}
            {selectedSlot && (
              <div className="mb-6">
                <h3 className="text-base font-semibold mb-3">Choose time</h3>
                <div className="flex flex-wrap gap-2">
                  {slotsForSelectedDate.map((slot) => {
                    const isSelected = selectedSlot._id === slot._id;
                    const isSoldOut = slot.availableSpots === 0;
                    const isLowStock = slot.availableSpots > 0 && slot.availableSpots < 5;
                    
                    return (
                      <button
                        key={slot._id}
                        onClick={() => !isSoldOut && setSelectedSlot(slot)}
                        disabled={isSoldOut}
                        className={`px-4 py-2 rounded-md border text-sm transition-colors ${
                          isSelected
                            ? 'bg-yellow-400 border-yellow-400 text-black font-medium'
                            : isSoldOut
                            ? 'bg-gray-200 border-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
                        }`}
                      >
                        <div>{slot.startTime}</div>
                        {isSoldOut && (
                          <div className="text-xs text-red-600">Sold out</div>
                        )}
                        {isLowStock && !isSelected && (
                          <div className="text-xs text-red-600">{slot.availableSpots} left</div>
                        )}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  All times are in IST (GMT +5:30)
                </p>
              </div>
            )}

            {/* About */}
            <div className="mb-6">
              <h3 className="text-base font-semibold mb-3">About</h3>
              <div className="bg-[#EFEFEF] p-4 rounded-md">
                <p className="text-sm text-gray-800">
                  {experience.highlights.join('. ')}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Price Card */}
          <div className="lg:col-span-1">
            <div className="bg-[#EFEFEF] rounded-lg shadow-sm p-6 sticky top-6">
              {/* Price */}
              <div className="flex justify-between items-start mb-4">
                <span className="text-sm text-gray-600">Starts at</span>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">₹{subtotal}</div>
                </div>
              </div>

              {/* Quantity */}
              <div className="flex justify-between items-center mb-6 pb-4 border-b">
                <span className="text-sm text-gray-600">Quantity</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-50"
                  >
                    −
                  </button>
                  <span className="text-base font-medium w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => {
                      const maxQty = selectedSlot?.availableSpots || 10;
                      setQuantity(Math.min(maxQty, quantity + 1));
                    }}
                    className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-gray-900">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Taxes</span>
                  <span className="font-medium text-gray-900">₹{taxes}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-3">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              {/* Confirm Button */}
              <button
                onClick={handleConfirm}
                className="w-full bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
