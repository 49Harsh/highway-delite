'use client';

export default function TestStyles() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">TailwindCSS Test Page</h1>
        
        {/* Buttons Test */}
        <div className="card p-6">
          <h2 className="text-2xl font-bold mb-4">Buttons</h2>
          <div className="flex gap-4">
            <button className="btn-primary">Primary Button</button>
            <button className="btn-secondary">Secondary Button</button>
            <button className="btn-primary" disabled>Disabled Button</button>
          </div>
        </div>

        {/* Input Test */}
        <div className="card p-6">
          <h2 className="text-2xl font-bold mb-4">Input Fields</h2>
          <input type="text" className="input-field" placeholder="Test Input" />
        </div>

        {/* TailwindCSS Utilities Test */}
        <div className="card p-6">
          <h2 className="text-2xl font-bold mb-4">TailwindCSS Utilities</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-500 text-white p-4 rounded-lg">Blue Box</div>
            <div className="bg-green-500 text-white p-4 rounded-lg">Green Box</div>
            <div className="bg-red-500 text-white p-4 rounded-lg">Red Box</div>
          </div>
        </div>

        {/* Loading Spinner Test */}
        <div className="card p-6">
          <h2 className="text-2xl font-bold mb-4">Loading Spinner</h2>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
