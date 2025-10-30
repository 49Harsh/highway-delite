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
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = ['All', 'Adventure', 'Cultural', 'Food & Drink', 'Nature', 'Wellness', 'Entertainment'];

  useEffect(() => {
    fetchExperiences();
  }, [selectedCategory, searchTerm]);

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      setError('');
      const params: any = {};
      if (selectedCategory && selectedCategory !== 'All') {
        params.category = selectedCategory;
      }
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
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-bold text-gray-900">BookIt</h1>
          <p className="text-gray-600 mt-2">Discover amazing travel experiences</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <input
            type="text"
            placeholder="Search experiences by title or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field max-w-2xl"
          />
          
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category === 'All' ? '' : category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  (category === 'All' && !selectedCategory) || selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : experiences.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No experiences found. Try adjusting your filters.</p>
          </div>
        ) : (
          <>
            <p className="text-gray-700 mb-6">{experiences.length} experiences found</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {experiences.map((experience) => (
                <ExperienceCard key={experience._id} experience={experience} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
