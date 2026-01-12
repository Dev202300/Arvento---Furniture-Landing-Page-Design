import React, { useState } from 'react'

const HeroSection = () => {
  const [activePanel, setActivePanel] = useState(null);

  const colorOptions = [
    { name: 'White', value: '#FFFFFF', label: 'white' },
    { name: 'Black', value: '#000000', label: 'black' },
    { name: 'Beige', value: '#F5F5DC', label: 'beige' },
    { name: 'Brown', value: '#8B4513', label: 'brown' },
    { name: 'Gray', value: '#808080', label: 'gray' },
  ];

  const handleHotspotClick = (panelId) => {
    if (activePanel === panelId) {
      setActivePanel(null); // Close if clicking the same hotspot
    } else {
      setActivePanel(panelId); // Open the clicked hotspot's panel
    }
  };

  const handleColorSelect = (color) => {
    setActivePanel(null); // Close panel after selection
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Full Background Image from Unsplash */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1916&q=80"
          alt="Modern minimalist living room interior"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900/70"></div>
        {/* Bottom fade to white */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10"></div>
        {/* Wood panel overlay effect - vertical panels */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(255,255,255,0.03) 60px, rgba(255,255,255,0.03) 61px)'
        }}></div>
      </div>

      {/* Content Container */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white text-center mb-6 max-w-5xl leading-tight animate-fade-in-up">
          Make Your Interior More Minimalistic & Modern
        </h1>

        {/* Subtext */}
        <p className="text-white/80 text-sm sm:text-base md:text-lg lg:text-xl text-center mb-8 max-w-3xl px-4">
          Turn your room with arvento into a lot more minimalist and modern with ease and speed
        </p>

        {/* Search Bar */}
        <div className="w-full max-w-2xl px-4 mb-12">
          <div className="flex items-center bg-black/40 rounded-full border border-gray-500/30 overflow-hidden animate-glow-ring">
            <input
              type="text"
              placeholder="Search furniture"
              className="flex-1 px-6 py-4 bg-transparent text-white placeholder-gray-400 focus:outline-none"
            />
            <button className="bg-orange-500 hover:bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors m-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Hotspots - positioned relative to full section */}
      {/* Hotspot on lamp (left side) */}
      <div
        className="absolute bottom-32 left-8 sm:left-12 md:left-16 lg:left-20 w-4 h-4 bg-white rounded-full border-2 border-orange-500 cursor-pointer hover:scale-125 transition-transform z-30 shadow-lg"
        onClick={() => handleHotspotClick('lamp')}
      >
        <div className="absolute inset-0 bg-orange-500 rounded-full animate-enhanced-ping opacity-40"></div>
      </div>
      {activePanel === 'lamp' && (
        <div className="absolute bottom-40 left-8 sm:left-12 md:left-16 lg:left-20 transform -translate-x-1/2 bg-white/30 backdrop-blur-sm rounded-lg shadow-lg p-2 z-40 flex space-x-1">
          {colorOptions.map((color, index) => (
            <button
              key={index}
              className="w-6 h-6 rounded-full border border-white/50 cursor-pointer hover:scale-110 transition-transform"
              style={{ backgroundColor: color.value }}
              onClick={(e) => {
                e.stopPropagation();
                handleColorSelect(color);
              }}
              title={color.name}
            />
          ))}
        </div>
      )}

      {/* Hotspot on plant (right side) */}
      <div
        className="absolute bottom-24 right-8 sm:right-12 md:right-16 lg:right-20 w-4 h-4 bg-white rounded-full border-2 border-orange-500 cursor-pointer hover:scale-125 transition-transform z-30 shadow-lg"
        onClick={() => handleHotspotClick('plant')}
      >
        <div className="absolute inset-0 bg-orange-500 rounded-full animate-enhanced-ping opacity-40"></div>
      </div>
      {activePanel === 'plant' && (
        <div className="absolute bottom-32 right-8 sm:right-12 md:right-16 lg:right-20 transform translate-x-1/2 bg-white/30 backdrop-blur-sm rounded-lg shadow-lg p-2 z-40 flex space-x-1">
          {colorOptions.map((color, index) => (
            <button
              key={index}
              className="w-6 h-6 rounded-full border border-white/50 cursor-pointer hover:scale-110 transition-transform"
              style={{ backgroundColor: color.value }}
              onClick={(e) => {
                e.stopPropagation();
                handleColorSelect(color);
              }}
              title={color.name}
            />
          ))}
        </div>
      )}

      {/* Hotspot on coffee table decoration (center) */}
      <div
        className="absolute bottom-40 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white rounded-full border-2 border-orange-500 cursor-pointer hover:scale-125 transition-transform z-30 shadow-lg"
        onClick={() => handleHotspotClick('table')}
      >
        <div className="absolute inset-0 bg-orange-500 rounded-full animate-enhanced-ping opacity-40"></div>
      </div>
      {activePanel === 'table' && (
        <div className="absolute bottom-48 left-1/2 transform -translate-x-1/2 bg-white/30 backdrop-blur-sm rounded-lg shadow-lg p-2 z-40 flex space-x-1">
          {colorOptions.map((color, index) => (
            <button
              key={index}
              className="w-6 h-6 rounded-full border border-white/50 cursor-pointer hover:scale-110 transition-transform"
              style={{ backgroundColor: color.value }}
              onClick={(e) => {
                e.stopPropagation();
                handleColorSelect(color);
              }}
              title={color.name}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default HeroSection
