'use client';

import { useEffect, useState } from 'react';
import { experiencesAPI } from '@/lib/api';
import { Experience } from '@/types';
import ExperienceCard from '@/components/ExperienceCard';
import Loading from '@/components/Loading';
import ErrorMessage from '@/components/ErrorMessage';

export default function Home() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchExperiences();
  }, [searchTerm]);

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      setError('');
      const params: any = {};
      if (searchTerm) {
        params.search = searchTerm;
      }
      const response = await experiencesAPI.getAll(params);
      setExperiences(response.data.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch experiences');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">📍</span>
            </div>
            <span className="font-bold text-xl">highway<br/>delite</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Kayak"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg w-64 focus:outline-none focus:border-gray-400"
            />
            <button className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-medium hover:bg-yellow-500">
              Search
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : experiences.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No experiences found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {experiences.map((experience) => (
              <ExperienceCard key={experience._id} experience={experience} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
