import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fetchPlanetaryData, subscribeToPlanetaryUpdates } from '../services/supabase';

const ElegantPlanetClock = () => {
  const [language, setLanguage] = useState('en');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [planetaryData, setPlanetaryData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [error, setError] = useState(null);

  // Update time every second for real clock feeling
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Load planetary data
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const data = await fetchPlanetaryData();
        console.log('Loaded planetary data:', data);
        setPlanetaryData(data);
        setLastUpdated(new Date());
      } catch (error) {
        console.error('Error loading planetary data:', error);
        setError('Failed to load planetary data. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
    
    // Set up real-time subscription
    const subscription = subscribeToPlanetaryUpdates((payload) => {
      console.log('Real-time update:', payload);
      loadData();
    });

    // Auto-refresh every 10 minutes (reduced frequency)
    const autoRefreshInterval = setInterval(() => {
      console.log('Auto-refreshing planetary data...');
      loadData();
    }, 10 * 60 * 1000);

    return () => {
      subscription.unsubscribe();
      clearInterval(autoRefreshInterval);
    };
  }, []);


  // Enhanced planet configuration with better colors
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

  // Planet order for display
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

  // Enhanced Analog Clock Component
  const AnalogClock = ({ planet, data, index }) => {
    const config = planets[planet];
    const rasiConfig = rasis[data.current_rasi];
    
    if (!config || !rasiConfig) return null;
    
    // Clock hand angle (0° = 12 o'clock position, progresses clockwise)
    const handAngle = ((data.degree || 0) / 30) * 360;
    
    // Create hour marks (like a real clock)
    const hourMarks = Array.from({ length: 12 }, (_, i) => i * 30);
    
    return (
      <motion.div 
        className={`group relative ${config.bgColor} rounded-3xl p-6 transition-all duration-300 hover:shadow-xl border border-gray-100`}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        whileHover={{ y: -5, scale: 1.02 }}
      >
        
        {/* Planet name and current position */}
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
            {data.degree?.toFixed(2)}° • {rasiConfig[language]} {rasiConfig.symbol}
          </div>
        </div>
        
        {/* The actual analog clock */}
        <div className="relative w-40 h-40 mx-auto mb-4">
          
          {/* Clock face - white circle with shadow */}
          <div className="absolute inset-0 bg-white rounded-full shadow-lg border-4 border-gray-200">
            
            {/* Hour markers (like a real clock) */}
            {hourMarks.map((angle, markIndex) => {
              const isMainHour = markIndex % 3 === 0; // 12, 3, 6, 9 positions
              const radian = (angle - 90) * (Math.PI / 180);
              const innerRadius = isMainHour ? 65 : 70;
              const outerRadius = 75;
              
              const x1 = 80 + innerRadius * Math.cos(radian);
              const y1 = 80 + innerRadius * Math.sin(radian);
              const x2 = 80 + outerRadius * Math.cos(radian);
              const y2 = 80 + outerRadius * Math.sin(radian);
              
              return (
                <div key={angle} className="absolute inset-0">
                  <svg width="160" height="160" className="absolute inset-0">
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
            
            {/* Zodiac labels at 12, 3, 6, 9 positions */}
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700">
              0°
            </div>
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs font-semibold text-gray-700">
              7.5°
            </div>
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700">
              15°
            </div>
            <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-xs font-semibold text-gray-700">
              22.5°
            </div>
            
            {/* Clock hand (the magic!) */}
            <motion.div
              className="absolute top-1/2 left-1/2 origin-bottom transition-all duration-1000 ease-in-out"
              style={{
                transform: `translate(-50%, -100%) rotate(${handAngle}deg)`,
                transformOrigin: '50% 100%'
              }}
              animate={{
                rotate: handAngle
              }}
              transition={{ duration: 2, ease: "easeInOut" }}
            >
              {/* Hand shadow */}
              <div 
                className="w-1 h-12 bg-black opacity-20 rounded-full"
                style={{ marginLeft: '1px', marginTop: '1px' }}
              />
              {/* Actual hand */}
              <div 
                className="w-1 h-12 rounded-full absolute top-0 left-0"
                style={{ backgroundColor: config.color }}
              />
              {/* Hand tip */}
              <div 
                className="w-2 h-2 rounded-full absolute -top-1 left-1/2 transform -translate-x-1/2"
                style={{ backgroundColor: config.color }}
              />
            </motion.div>
            
            {/* Center hub (like real clocks) */}
            <div 
              className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full transform -translate-x-1/2 -translate-y-1/2 z-10"
              style={{ backgroundColor: config.color }}
            />
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 z-20" />
            
            {/* Speed indicator */}
            {(data.movement_speed || 0) > 0.1 && (
              <div className={`absolute top-1 right-1 w-2 h-2 rounded-full ${
                (data.movement_speed || 0) > 1 ? 'bg-green-400' : 
                (data.movement_speed || 0) > 0.5 ? 'bg-yellow-400' : 'bg-blue-400'
              } animate-pulse`} />
            )}
          </div>
        </div>
        
        {/* Transit information */}
        <div className="text-center space-y-1">
          <div className="text-xs text-gray-500 uppercase tracking-wide">
            {language === 'ta' ? 'அடுத்த மாற்றம்' : 'Next Transit'}
          </div>
          <div className="font-mono text-sm font-semibold text-gray-800">
            {calculateTimeToNext(data.degree || 0, data.movement_speed || 0.1)}
          </div>
          <div className="text-xs text-gray-400">
            {data.is_retrograde ? '←' : '→'} 
            {Math.abs(data.movement_speed || 0).toFixed(2)}°/day
          </div>
        </div>
      </motion.div>
    );
  };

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
          <div className="text-gray-500 text-sm mt-2">Fetching cosmic positions</div>
        </motion.div>
      </div>
    );
  }

  // Show error state if no data
  if (Object.keys(planetaryData).length === 0 && !isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <div className="text-red-600 text-xl font-semibold">No Planetary Data Available</div>
          <div className="text-gray-500 text-sm mt-2">Please check your database connection</div>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Retry
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      
      {/* Header with real-time clock */}
      <div className="pt-8 pb-6 text-center">
        <div className="mb-4">
          <h1 className="text-4xl font-light text-gray-800 mb-2">
            {language === 'ta' ? 'நவக்கிரக கடிகாரங்கள்' : 'Planetary Clocks'}
          </h1>
          <div className="text-sm text-gray-500 font-mono">
            {currentTime.toLocaleString(language === 'ta' ? 'ta-IN' : 'en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit'
            })}
          </div>
          {lastUpdated && (
            <div className="text-xs text-gray-400 mt-1">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </div>
          )}
          {error && (
            <div className="text-red-600 bg-red-100 px-3 py-1 rounded mt-2 inline-block">
              {error}
            </div>
          )}
        </div>
        
        {/* Language toggle */}
        <div className="inline-flex bg-white rounded-full p-1 shadow-md border border-gray-200">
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

      {/* Grid of analog clocks */}
      <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
          {planetOrder.map((planet, index) => (
            <AnalogClock 
              key={planet}
              planet={planet}
              data={planetaryData[planet]}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Ticking indicator */}
      <div className="fixed bottom-6 right-6 bg-white rounded-full p-3 shadow-lg border border-gray-200">
        <div className={`w-3 h-3 rounded-full transition-all duration-200 ${
          currentTime.getSeconds() % 2 === 0 ? 'bg-green-400 scale-110' : 'bg-green-300 scale-100'
        }`} />
      </div>
    </div>
  );
};

export default ElegantPlanetClock;
