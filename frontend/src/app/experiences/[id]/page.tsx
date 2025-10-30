'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { experiencesAPI } from '@/lib/api';
import { Experience, Slot } from '@/types';
import Loading from '@/components/Loading';
import ErrorMessage from '@/components/ErrorMessage';

export default function ExperienceDetails({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const resolvedParams = use(params);
  const [experience, setExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [numberOfPeople, setNumberOfPeople] = useState(1);

  useEffect(() => {
    fetchExperience();
  }, [resolvedParams.id]);

  const fetchExperience = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await experiencesAPI.getById(resolvedParams.id);
      setExperience(response.data.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch experience details');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const handleBookNow = () => {
    if (!selectedSlot) {
      alert('Please select a time slot');
      return;
    }
    if (numberOfPeople < 1 || numberOfPeople > selectedSlot.availableSpots) {
      alert(`Please select between 1 and ${selectedSlot.availableSpots} people`);
      return;
    }
    
    // Navigate to checkout with state
    const checkoutData = {
      experienceId: resolvedParams.id,
      slotId: selectedSlot._id,
      numberOfPeople,
      experienceTitle: experience?.title,
      slotDate: formatDate(selectedSlot.date),
      slotTime: `${selectedSlot.startTime} - ${selectedSlot.endTime}`,
      price: selectedSlot.price
    };
    
    sessionStorage.setItem('checkoutData', JSON.stringify(checkoutData));
    router.push('/checkout');
  };

  if (loading) return <Loading />;
  if (error) return <div className="max-w-7xl mx-auto px-4 py-8"><ErrorMessage message={error} /></div>;
  if (!experience) return <div className="max-w-7xl mx-auto px-4 py-8"><ErrorMessage message="Experience not found" /></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button onClick={() => router.push('/')} className="text-blue-600 hover:text-blue-700 font-medium">
            ← Back to Experiences
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Image Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          <div className="relative h-96 rounded-xl overflow-hidden">
            <Image src={experience.image} alt={experience.title} fill className="object-cover" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {experience.images.slice(1, 5).map((img, idx) => (
              <div key={idx} className="relative h-44 rounded-xl overflow-hidden">
                <Image src={img} alt={`${experience.title} ${idx + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                  {experience.category}
                </span>
                <span className="text-gray-600">📍 {experience.location}</span>
                <span className="text-gray-600">⏱️ {experience.duration}</span>
              </div>
              
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{experience.title}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500 text-xl">⭐</span>
                  <span className="font-semibold text-lg">{experience.rating}</span>
                  <span className="text-gray-600">({experience.reviewCount} reviews)</span>
                </div>
              </div>
              
              <p className="text-gray-700 text-lg leading-relaxed">{experience.description}</p>
            </div>

            <div className="card p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Highlights</h2>
              <ul className="space-y-2">
                {experience.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span className="text-gray-700">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What's Included</h2>
              <ul className="space-y-2">
                {experience.included.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
              <ul className="space-y-2">
                {experience.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-orange-600 mt-1">!</span>
                    <span className="text-gray-700">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-8">
              <div className="mb-6">
                <span className="text-gray-600">Starting from</span>
                <p className="text-3xl font-bold text-gray-900">₹{experience.basePrice}</p>
                <span className="text-gray-600 text-sm">per person</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Select Date & Time</label>
                  {experience.slots.length === 0 ? (
                    <p className="text-red-600">No slots available</p>
                  ) : (
                    <div className="space-y-2">
                      {experience.slots.map((slot) => (
                        <button
                          key={slot._id}
                          onClick={() => setSelectedSlot(slot)}
                          disabled={slot.availableSpots === 0}
                          className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                            selectedSlot?._id === slot._id
                              ? 'border-blue-600 bg-blue-50'
                              : slot.availableSpots === 0
                              ? 'border-gray-200 bg-gray-100 cursor-not-allowed'
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                        >
                          <p className="font-medium text-gray-900">{formatDate(slot.date)}</p>
                          <p className="text-sm text-gray-600">{slot.startTime} - {slot.endTime}</p>
                          <p className="text-sm text-gray-600 mt-1">
                            {slot.availableSpots === 0 ? (
                              <span className="text-red-600 font-medium">Sold Out</span>
                            ) : (
                              `${slot.availableSpots} spots available`
                            )}
                          </p>
                          <p className="text-lg font-bold text-gray-900 mt-2">₹{slot.price}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {selectedSlot && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Number of People</label>
                    <input
                      type="number"
                      min="1"
                      max={selectedSlot.availableSpots}
                      value={numberOfPeople}
                      onChange={(e) => setNumberOfPeople(parseInt(e.target.value))}
                      className="input-field"
                    />
                    <p className="text-sm text-gray-600 mt-2">
                      Total: ₹{selectedSlot.price * numberOfPeople}
                    </p>
                  </div>
                )}

                <button
                  onClick={handleBookNow}
                  disabled={!selectedSlot}
                  className="btn-primary w-full"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
