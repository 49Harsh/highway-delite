import Link from 'next/link';
import Image from 'next/image';
import { Experience } from '@/types';

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <Link href={`/experiences/${experience._id}`} className="block">
      <div className="card hover:shadow-lg transition-shadow duration-300">
        <div className="relative h-64 w-full">
          <Image
            src={experience.image}
            alt={experience.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-800">
            ₹{experience.basePrice}
          </div>
        </div>
        
        <div className="p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
              {experience.category}
            </span>
            <span className="text-sm text-gray-600">
              📍 {experience.location}
            </span>
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
            {experience.title}
          </h3>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {experience.shortDescription}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-yellow-500">⭐</span>
              <span className="font-semibold text-gray-900">{experience.rating}</span>
              <span className="text-gray-500 text-sm">({experience.reviewCount})</span>
            </div>
            <span className="text-gray-600 text-sm">⏱️ {experience.duration}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
