import React, { useState, useEffect } from 'react';
import { fetchPlanetaryData } from '../services/supabase';

const PlanetaryClock = () => {
  const [language, setLanguage] = useState('en');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [planetaryData, setPlanetaryData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Update time every second for real clock feeling
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Load planetary data from Supabase
  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('🚀 Loading planetary data from Supabase...');
        setLoading(true);
        
        const data = await fetchPlanetaryData();
        console.log('📊 Data received:', data);
        
        setPlanetaryData(data);
        setLoading(false);
        
        console.log('✅ Data loading completed');
      } catch (error) {
        console.error('❌ Error loading data:', error);
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  // Simplified bilingual support
  const planets = {
    Sun: { ta: 'சூரியன்', en: 'Sun', color: '#f59e0b', bgColor: 'bg-amber-50' },
    Moon: { ta: 'சந்திரன்', en: 'Moon', color: '#3b82f6', bgColor: 'bg-blue-50' },
    Mercury: { ta: 'புதன்', en: 'Mercury', color: '#10b981', bgColor: 'bg-emerald-50' },
    Venus: { ta: 'சுக்கிரன்', en: 'Venus', color: '#ec4899', bgColor: 'bg-pink-50' },
    Mars: { ta: 'செவ்வாய்', en: 'Mars', color: '#ef4444', bgColor: 'bg-red-50' },
    Jupiter: { ta: 'குரு', en: 'Jupiter', color: '#f59e0b', bgColor: 'bg-yellow-50' },
    Saturn: { ta: 'சனி', en: 'Saturn', color: '#8b5cf6', bgColor: 'bg-violet-50' },
    Rahu: { ta: 'ராகு', en: 'Rahu', color: '#6b7280', bgColor: 'bg-gray-50' },
    Ketu: { ta: 'கேது', en: 'Ketu', color: '#6b7280', bgColor: 'bg-slate-50' }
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
    Pisces: { ta: 'மீனம்', en: 'Pisces', symbol: '♓' },
    // Sanskrit/Vedic names from your actual data
    Mesha: { ta: 'மேஷம்', en: 'Aries', symbol: '♈' },
    Vrishabha: { ta: 'ரிஷபம்', en: 'Taurus', symbol: '♉' },
    Mithuna: { ta: 'மிதுனம்', en: 'Gemini', symbol: '♊' },
    Karka: { ta: 'கடகம்', en: 'Cancer', symbol: '♋' },
    Simha: { ta: 'சிம்மம்', en: 'Leo', symbol: '♌' },
    Kanya: { ta: 'கன்னி', en: 'Virgo', symbol: '♍' },
    Tula: { ta: 'துலாம்', en: 'Libra', symbol: '♎' },
    Vrishchika: { ta: 'விருச்சிகம்', en: 'Scorpio', symbol: '♏' },
    Dhanu: { ta: 'தனுசு', en: 'Sagittarius', symbol: '♐' },
    Makara: { ta: 'மகரம்', en: 'Capricorn', symbol: '♑' },
    Kumbha: { ta: 'கும்பம்', en: 'Aquarius', symbol: '♒' },
    Meena: { ta: 'மீனம்', en: 'Pisces', symbol: '♓' }
  };

  // Get planet data from Supabase or fallback to mock data
  const getPlanetData = () => {
    if (!planetaryData) {
      // Fallback data while loading
      return [
        { planet: 'Sun', rasi: 'Capricorn', degree: 18.23, speed: 1.0, transitHours: 288, is_retrograde: false },
        { planet: 'Moon', rasi: 'Cancer', degree: 7.89, speed: 13.2, transitHours: 41, is_retrograde: false },
        { planet: 'Mercury', rasi: 'Capricorn', degree: 25.67, speed: 1.8, transitHours: 58, is_retrograde: false },
        { planet: 'Venus', rasi: 'Capricorn', degree: 22.34, speed: 1.2, transitHours: 154, is_retrograde: false },
        { planet: 'Mars', rasi: 'Capricorn', degree: 14.78, speed: 0.6, transitHours: 608, is_retrograde: false },
        { planet: 'Jupiter', rasi: 'Gemini', degree: 23.91, speed: 0.08, transitHours: 1825, is_retrograde: true },
        { planet: 'Saturn', rasi: 'Pisces', degree: 4.56, speed: 0.03, transitHours: 20344, is_retrograde: false },
        { planet: 'Rahu', rasi: 'Aquarius', degree: 16.43, speed: -0.05, transitHours: 6504, is_retrograde: true },
        { planet: 'Ketu', rasi: 'Leo', degree: 16.43, speed: -0.05, transitHours: 6504, is_retrograde: true }
      ];
    }

    // Convert Supabase data to the format expected by the component
    const planetOrder = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
    
    return planetOrder.map(planetName => {
      const data = planetaryData[planetName];
      if (data) {
        // Calculate transit hours based on degree and speed
        const degreesToNext = 30 - (data.degree % 30);
        const transitHours = degreesToNext / Math.abs(data.movement_speed || 0.1);
        
        return {
          planet: planetName,
          rasi: data.current_rasi,
          degree: data.degree,
          speed: data.movement_speed,
          transitHours: transitHours,
          is_retrograde: data.is_retrograde || false
        };
      }
      
      // Fallback if planet data not found
      return {
        planet: planetName,
        rasi: 'Unknown',
        degree: 0,
        speed: 0.1,
        transitHours: 1000,
        is_retrograde: false
      };
    });
  };

  // Analog Clock Component - feels like a real clock!
  const AnalogClock = ({ planet, rasi, degree, transitHours, speed, is_retrograde }) => {
    const config = planets[planet];
    const rasiConfig = rasis[rasi];
    
    // Calculate next rasi
    const getNextRasi = (currentRasi) => {
      const rasiOrder = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
      const currentIndex = rasiOrder.indexOf(currentRasi);
      if (currentIndex !== -1) {
        return rasiOrder[(currentIndex + 1) % 12];
      }
      return 'Unknown';
    };
    
    const nextRasi = getNextRasi(rasi);
    const nextRasiConfig = rasis[nextRasi];
    
    // Clock hand angle (0° = 12 o'clock position, progresses clockwise)
    const handAngle = (degree / 30) * 360;
    
    // Create hour marks (like a real clock)
    const hourMarks = Array.from({ length: 12 }, (_, i) => i * 30);
    
    // Format transit time like clock time
    const formatTransitTime = (hours) => {
      if (hours < 24) {
        return `${Math.floor(hours)}h ${Math.floor((hours % 1) * 60)}m`;
      } else if (hours < 720) {
        const days = Math.floor(hours / 24);
        const remainingHours = Math.floor(hours % 24);
        return `${days}d ${remainingHours}h`;
      } else {
        const months = Math.floor(hours / 720);
        return `${months}mo`;
      }
    };

    return (
      <div className={`group relative ${config.bgColor} rounded-3xl p-4 sm:p-6 transition-all duration-300 hover:shadow-xl border border-gray-100`}>
        
        {/* Planet name and current position */}
        <div className="text-center mb-4">
          <h3 className="text-lg font-bold text-gray-800 mb-1">
            {config[language]}
            {is_retrograde && (
              <span className="ml-2 text-xs bg-red-500 text-white px-2 py-1 rounded-full">
                R
              </span>
            )}
          </h3>
          <div className="text-sm text-gray-600 font-bold">
            <span className="font-extrabold">{degree.toFixed(2)}°</span> • <span className="font-extrabold underline">{rasiConfig?.[language] || rasi}</span> {rasiConfig?.symbol || ''}
          </div>
        </div>
        
        {/* The actual analog clock */}
        <div className="relative w-40 h-40 mx-auto mb-4">
          
          {/* Clock face - white circle with shadow */}
          <div className="absolute inset-0 bg-white rounded-full shadow-lg border-4 border-gray-200">
            
            {/* Hour markers (like a real clock) */}
            {hourMarks.map((angle, index) => {
              const isMainHour = index % 3 === 0; // 12, 3, 6, 9 positions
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
            <div
              className="absolute top-1/2 left-1/2 origin-bottom transition-all duration-1000 ease-in-out"
              style={{
                transform: `translate(-50%, -100%) rotate(${handAngle}deg)`,
                transformOrigin: '50% 100%'
              }}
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
            </div>
            
            {/* Center hub (like real clocks) */}
            <div 
              className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full transform -translate-x-1/2 -translate-y-1/2 z-10"
              style={{ backgroundColor: config.color }}
            />
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 z-20" />
            
            {/* Speed indicator */}
            {Math.abs(speed) > 0.1 && (
              <div className={`absolute top-1 right-1 w-2 h-2 rounded-full ${speed > 0 ? 'bg-green-400' : 'bg-orange-400'} animate-pulse`} />
            )}
          </div>
        </div>
        
        {/* Transit information */}
        <div className="text-center space-y-1">
          <div className="text-xs text-gray-500 uppercase tracking-wide">
            {language === 'ta' ? 'அடுத்த மாற்றம்' : 'Next Transit'}
          </div>
          <div className="font-mono text-sm font-semibold text-gray-800">
            {formatTransitTime(transitHours)}
          </div>
          <div className="text-xs text-gray-600 font-medium">
            → {nextRasiConfig?.[language] || nextRasi} {nextRasiConfig?.symbol || ''}
          </div>
          <div className="text-xs text-gray-400">
            {speed > 0 ? '→' : speed < 0 ? '←' : '—'} 
            {speed !== 0 && ` ${Math.abs(speed).toFixed(2)}°/day`}
          </div>
        </div>
      </div>
    );
  };

  const planetData = getPlanetData();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">☉</div>
          <div className="text-xl font-semibold text-gray-800 mb-2">
            {language === 'ta' ? 'நவக்கிரக கடிகாரங்கள்' : 'Planetary Clocks'}
          </div>
          <div className="text-sm text-gray-600">
            {language === 'ta' ? 'தரவு ஏற்றப்படுகிறது...' : 'Loading planetary data...'}
          </div>
          <div className="mt-4 text-xs text-gray-500">
            📡 Connecting to Supabase database
          </div>
        </div>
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
          {planetaryData && (
            <div className="mt-2 text-xs text-green-600 bg-green-100 px-3 py-1 rounded-full inline-block">
              ✅ Connected to Supabase • {Object.keys(planetaryData).length} planets loaded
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {planetData.map((data, index) => (
            <div
              key={data.planet}
              className="opacity-0 animate-fade-in"
              style={{ 
                animationDelay: `${index * 150}ms`,
                animationFillMode: 'forwards'
              }}
            >
              <AnalogClock {...data} />
            </div>
          ))}
        </div>
      </div>

      {/* Ticking indicator */}
      <div className="fixed bottom-6 right-6 bg-white rounded-full p-3 shadow-lg border border-gray-200">
        <div className={`w-3 h-3 rounded-full transition-all duration-200 ${
          currentTime.getSeconds() % 2 === 0 ? 'bg-green-400 scale-110' : 'bg-green-300 scale-100'
        }`} />
      </div>

      {/* CSS animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        
        @keyframes tick {
          0%, 50% {
            transform: scale(1);
          }
          25% {
            transform: scale(1.1);
          }
        }
        .animate-tick {
          animation: tick 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default PlanetaryClock;
