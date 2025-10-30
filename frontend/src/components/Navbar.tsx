'use client';

import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <button onClick={() => router.push('/')} className="flex items-center gap-2 hover:opacity-80">
          <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
            <span className="text-white text-xl">📍</span>
          </div>
          <div className="text-sm leading-tight">
            <div className="font-bold">highway</div>
            <div className="font-bold">delite</div>
          </div>
        </button>
        <button className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-medium hover:bg-yellow-500">
          Search
        </button>
      </div>
    </header>
  );
}
