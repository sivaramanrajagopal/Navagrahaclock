import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { fetchPlanetaryData } from '../services/supabase';

const HybridPlanetClock = () => {
  const [language, setLanguage] = useState('en');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [planetaryData, setPlanetaryData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fallback data if Supabase fails
  const fallbackData = useMemo(() => ({
    Sun: { planet: 'Sun', current_rasi: 'Capricorn', degree: 17.67, movement_speed: 1.0, is_retrograde: false },
    Moon: { planet: 'Moon', current_rasi: 'Cancer', degree: 2.39, movement_speed: 13.0, is_retrograde: false },
    Mercury: { planet: 'Mercury', current_rasi: 'Capricorn', degree: 24.85, movement_speed: 1.5, is_retrograde: false },
    Venus: { planet: 'Venus', current_rasi: 'Capricorn', degree: 23.67, movement_speed: 1.2, is_retrograde: false },
    Mars: { planet: 'Mars', current_rasi: 'Capricorn', degree: 12.33, movement_speed: 0.5, is_retrograde: false },
    Jupiter: { planet: 'Jupiter', current_rasi: 'Gemini', degree: 23.16, movement_speed: 0.08, is_retrograde: true },
    Saturn: { planet: 'Saturn', current_rasi: 'Pisces', degree: 4.40, movement_speed: 0.05, is_retrograde: false },
    Rahu: { planet: 'Rahu', current_rasi: 'Aquarius', degree: 16.32, movement_speed: 0.05, is_retrograde: true },
    Ketu: { planet: 'Ketu', current_rasi: 'Leo', degree: 16.32, movement_speed: 0.05, is_retrograde: true }
  }), []);

  // Memoize display data to prevent unnecessary re-calculations
  const displayData = useMemo(() => {
    return Object.keys(planetaryData).length > 0 ? planetaryData : fallbackData;
  }, [planetaryData, fallbackData]);

  // Update time every second (this won't cause refreshing)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Load data ONCE on mount - no more refreshes after this
  useEffect(() => {
    const loadDataOnce = async () => {
      try {
        console.log('Loading planetary data from Supabase...');
        setIsLoading(true);
        setError(null);

        const data = await fetchPlanetaryData();
        console.log('Successfully loaded data:', data);

        setPlanetaryData(data);
        setIsLoading(false);

        console.log('Data loading complete. No more refreshes.');
      } catch (error) {
        console.error('Error loading planetary data:', error);
        setError('Failed to load planetary data. Using fallback data.');
        setIsLoading(false);
      }
    };

    // Only load once when component mounts
    loadDataOnce();
  }, []); // Empty dependency array to run only once on mount

  // Planet configuration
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

  const planetOrder = [
    'Sun', 'Moon', 'Mars',
    'Mercury', 'Jupiter', 'Venus',
    'Saturn', 'Rahu', 'Ketu'
  ];

  // Calculate time to next rasi with memoization
  const calculateTimeToNext = useCallback((currentDegree, movementSpeed) => {
    if (!currentDegree || !movementSpeed || movementSpeed <= 0) {
      return 'Unknown';
    }

    const degreesToNext = 30 - (currentDegree % 30);
    const daysToNext = degreesToNext / Math.abs(movementSpeed);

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
  }, []);

  // Hybrid Clock Component
  const HybridClock = React.memo(({ planet, data, index }) => {
    const config = planets[planet];
    const rasiConfig = rasis[data?.current_rasi];

    if (!config || !data) {
      return (
        <div className="bg-gray-100 rounded-3xl p-6 shadow-lg border border-gray-200">
          <div className="text-center text-gray-500">
            <p>No data available for {planet}</p>
          </div>
        </div>
      );
    }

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
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-indigo-600 text-4xl mb-4 animate-pulse">☉</div>
          <div className="text-indigo-600 text-xl font-semibold">Loading Planetary Data...</div>
          <div className="text-gray-500 text-sm mt-2">Fetching from Supabase database</div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">

      {/* Header */}
      <div className="pt-8 pb-6 text-center">
        <h1 className="text-4xl font-light text-gray-800 mb-2">
          {language === 'ta' ? 'நவக்கிரக கடிகாரங்கள்' : 'Planetary Clocks'}
        </h1>
        <div className="text-sm text-gray-500 font-mono">
          {currentTime.toLocaleString(language === 'ta' ? 'ta-IN' : 'en-US', {
            dateStyle: 'medium',
            timeStyle: 'medium'
          })}
        </div>

        {/* Data source indicator */}
        <div className="text-xs text-gray-400 mt-1">
          {Object.keys(planetaryData).length > 0 ?
            '📡 Live data from Supabase' :
            '📋 Using fallback data'
          }
          {error && <span className="text-red-500 ml-2">({error})</span>}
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
            <HybridClock
              key={planet}
              planet={planet}
              data={displayData[planet]}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HybridPlanetClock;