import React, { useState } from 'react';
import { motion } from 'framer-motion';

const StaticPlanetClock = () => {
  const [language, setLanguage] = useState('en');

  // Static planet configuration
  const planets = {
    Sun: { ta: 'சூரியன்', en: 'Sun', color: '#f59e0b', bgColor: 'bg-amber-50' },
    Moon: { ta: 'சந்திரன்', en: 'Moon', color: '#3b82f6', bgColor: 'bg-blue-50' },
    Mercury: { ta: 'புதன்', en: 'Mercury', color: '#10b981', bgColor: 'bg-emerald-50' },
    Venus: { ta: 'வெள்ளி', en: 'Venus', color: '#ec4899', bgColor: 'bg-pink-50' },
    Mars: { ta: 'செவ்வாய்', en: 'Mars', color: '#ef4444', bgColor: 'bg-red-50' },
    Jupiter: { ta: 'வியாழன்', en: 'Jupiter', color: '#8b5cf6', bgColor: 'bg-violet-50' },
    Saturn: { ta: 'சனி', en: 'Saturn', color: '#6b7280', bgColor: 'bg-gray-50' },
    Rahu: { ta: 'ராகு', en: 'Rahu', color: '#374151', bgColor: 'bg-slate-50' },
    Ketu: { ta: 'கேது', en: 'Ketu', color: '#4b5563', bgColor: 'bg-zinc-50' }
  };

  const rasis = {
    Aries: { ta: 'மேஷம்', en: 'Aries', symbol: '♈' },
    Taurus: { ta: 'ரிஷபம்', en: 'Taurus', symbol: '♉' },
    Gemini: { ta: 'மிதுனம்', en: 'Gemini', symbol: '♊' },
    Cancer: { ta: 'கடகம்', en: 'Cancer', symbol: '♋' },
    Leo: { ta: 'சிம்மம்', en: 'Leo', symbol: '♌' },
    Virgo: { ta: 'கன்னி', en: 'Virgo', symbol: '♍' },
    Libra: { ta: 'துலாம்', en: 'Libra', symbol: '♎' },
    Scorpio: { ta: 'விருச்சிகம்', en: 'Scorpio', symbol: '♏' },
    Sagittarius: { ta: 'தனுசு', en: 'Sagittarius', symbol: '♐' },
    Capricorn: { ta: 'மகரம்', en: 'Capricorn', symbol: '♑' },
    Aquarius: { ta: 'கும்பம்', en: 'Aquarius', symbol: '♒' },
    Pisces: { ta: 'மீனம்', en: 'Pisces', symbol: '♓' }
  };

  // Static planetary data (based on your database sample)
  const staticPlanetaryData = {
    Sun: {
      planet: 'Sun',
      current_rasi: 'Capricorn',
      next_rasi: 'Aquarius',
      degree: 17.67,
      movement_speed: 1.0,
      is_retrograde: false
    },
    Moon: {
      planet: 'Moon',
      current_rasi: 'Cancer',
      next_rasi: 'Leo',
      degree: 2.39,
      movement_speed: 13.0,
      is_retrograde: false
    },
    Mercury: {
      planet: 'Mercury',
      current_rasi: 'Capricorn',
      next_rasi: 'Aquarius',
      degree: 24.85,
      movement_speed: 1.5,
      is_retrograde: false
    },
    Venus: {
      planet: 'Venus',
      current_rasi: 'Capricorn',
      next_rasi: 'Aquarius',
      degree: 23.67,
      movement_speed: 1.2,
      is_retrograde: false
    },
    Mars: {
      planet: 'Mars',
      current_rasi: 'Capricorn',
      next_rasi: 'Aquarius',
      degree: 12.33,
      movement_speed: 0.5,
      is_retrograde: false
    },
    Jupiter: {
      planet: 'Jupiter',
      current_rasi: 'Gemini',
      next_rasi: 'Cancer',
      degree: 23.16,
      movement_speed: 0.08,
      is_retrograde: true
    },
    Saturn: {
      planet: 'Saturn',
      current_rasi: 'Pisces',
      next_rasi: 'Aries',
      degree: 4.40,
      movement_speed: 0.05,
      is_retrograde: false
    },
    Rahu: {
      planet: 'Rahu',
      current_rasi: 'Aquarius',
      next_rasi: 'Pisces',
      degree: 16.32,
      movement_speed: 0.05,
      is_retrograde: true
    },
    Ketu: {
      planet: 'Ketu',
      current_rasi: 'Leo',
      next_rasi: 'Virgo',
      degree: 16.32,
      movement_speed: 0.05,
      is_retrograde: true
    }
  };

  const planetOrder = [
    'Sun', 'Moon', 'Mars',
    'Mercury', 'Jupiter', 'Venus',
    'Saturn', 'Rahu', 'Ketu'
  ];

  // Calculate time to next rasi
  const calculateTimeToNext = (currentDegree, movementSpeed) => {
    const degreesToNext = 30 - (currentDegree % 30);
    const daysToNext = degreesToNext / movementSpeed;
    
    if (daysToNext < 1) {
      const totalHours = daysToNext * 24;
      const hours = Math.floor(totalHours);
      const minutes = Math.floor((totalHours - hours) * 60);
      return `${hours}h ${minutes}m`;
    } else if (daysToNext < 30) {
      const days = Math.floor(daysToNext);
      const remainingHours = Math.floor((daysToNext - days) * 24);
      if (remainingHours > 0) {
        return `${days}d ${remainingHours}h`;
      } else {
        return `${days}d`;
      }
    } else {
      const months = Math.floor(daysToNext / 30);
      const remainingDays = Math.floor(daysToNext % 30);
      if (remainingDays > 0) {
        return `${months}m ${remainingDays}d`;
      } else {
        return `${months}m`;
      }
    }
  };

  // Static Clock Component
  const StaticClock = ({ planet, data, index }) => {
    const config = planets[planet];
    const rasiConfig = rasis[data?.current_rasi];
    
    if (!config || !data) return null;
    
    const handAngle = ((data.degree || 0) / 30) * 360;
    
    return (
      <motion.div 
        className={`${config.bgColor} rounded-3xl p-6 shadow-lg border border-gray-100`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        whileHover={{ y: -5, scale: 1.02 }}
      >
        {/* Planet name */}
        <div className="text-center mb-4">
          <h3 className="text-lg font-bold text-gray-800 mb-1">
            {config[language]}
            {data.is_retrograde && (
              <span className="ml-2 text-xs bg-red-500 text-white px-2 py-1 rounded-full">
                R
              </span>
            )}
          </h3>
          <div className="text-xs text-gray-500">
            {data.degree?.toFixed(2)}° • {rasiConfig?.[language]} {rasiConfig?.symbol}
          </div>
        </div>
        
        {/* Clock face */}
        <div className="relative w-32 h-32 mx-auto mb-4">
          <div className="absolute inset-0 bg-white rounded-full shadow-lg border-2 border-gray-200">
            
            {/* Hour markers */}
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => {
              const isMainHour = i % 3 === 0;
              const radian = (angle - 90) * (Math.PI / 180);
              const innerRadius = isMainHour ? 55 : 60;
              const outerRadius = 62;
              
              const x1 = 64 + innerRadius * Math.cos(radian);
              const y1 = 64 + innerRadius * Math.sin(radian);
              const x2 = 64 + outerRadius * Math.cos(radian);
              const y2 = 64 + outerRadius * Math.sin(radian);
              
              return (
                <div key={angle} className="absolute inset-0">
                  <svg width="128" height="128" className="absolute inset-0">
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={isMainHour ? '#374151' : '#9CA3AF'}
                      strokeWidth={isMainHour ? 2 : 1}
                    />
                  </svg>
                </div>
              );
            })}
            
            {/* Degree labels */}
            <div className="absolute top-1 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700">
              0°
            </div>
            <div className="absolute right-1 top-1/2 transform -translate-y-1/2 text-xs font-semibold text-gray-700">
              7.5°
            </div>
            <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700">
              15°
            </div>
            <div className="absolute left-1 top-1/2 transform -translate-y-1/2 text-xs font-semibold text-gray-700">
              22.5°
            </div>
            
            {/* Clock hand */}
            <div
              className="absolute top-1/2 left-1/2 origin-bottom transition-all duration-1000"
              style={{
                transform: `translate(-50%, -100%) rotate(${handAngle}deg)`,
                transformOrigin: '50% 100%'
              }}
            >
              <div 
                className="w-1 h-8 rounded-full"
                style={{ backgroundColor: config.color }}
              />
            </div>
            
            {/* Center dot */}
            <div 
              className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full transform -translate-x-1/2 -translate-y-1/2"
              style={{ backgroundColor: config.color }}
            />
          </div>
        </div>
        
        {/* Transit info */}
        <div className="text-center">
          <div className="text-xs text-gray-500 mb-1">
            {language === 'ta' ? 'அடுத்த மாற்றம்' : 'Next Transit'}
          </div>
          <div className="font-mono text-sm font-semibold text-gray-800">
            {calculateTimeToNext(data.degree || 0, data.movement_speed || 0.1)}
          </div>
          <div className="text-xs text-gray-400 mt-1">
            {data.is_retrograde ? '←' : '→'} {Math.abs(data.movement_speed || 0).toFixed(2)}°/day
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      
      {/* Header */}
      <div className="pt-8 pb-6 text-center">
        <h1 className="text-4xl font-light text-gray-800 mb-2">
          {language === 'ta' ? 'நவக்கிரக கடிகாரங்கள்' : 'Planetary Clocks'}
        </h1>
        <div className="text-sm text-gray-500 font-mono">
          {new Date().toLocaleString()}
        </div>
        
        {/* Language toggle */}
        <div className="inline-flex bg-white rounded-full p-1 shadow-md border border-gray-200 mt-4">
          <button
            onClick={() => setLanguage('en')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              language === 'en' 
                ? 'bg-indigo-600 text-white shadow-sm' 
                : 'text-gray-600 hover:text-indigo-600'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('ta')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              language === 'ta' 
                ? 'bg-indigo-600 text-white shadow-sm' 
                : 'text-gray-600 hover:text-indigo-600'
            }`}
          >
            தமிழ்
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {planetOrder.map((planet, index) => (
            <StaticClock 
              key={planet}
              planet={planet}
              data={staticPlanetaryData[planet]}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StaticPlanetClock;
