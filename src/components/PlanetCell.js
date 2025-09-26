import React from 'react';
import { motion } from 'framer-motion';
import MiniClock from './MiniClock';
import { translations } from '../data/translations';

const PlanetCell = ({ planet, data, language, isAnimating }) => {
  // Handle missing data gracefully
  if (!data || !planet) {
    return (
      <motion.div 
        className="planet-cell bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-700"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="text-center text-gray-400">
          <div className="animate-pulse">Loading...</div>
        </div>
      </motion.div>
    );
  }

  // Remove unused planetInfo variable since we're using the new color system
  const planetName = translations.planets[planet]?.[language] || planet;
  const currentRasi = translations.rasis[data.current_rasi]?.[language] || data.current_rasi;
  
  // Calculate time to next rasi
  const timeToNext = calculateTimeToNext(data.degree || 0, data.movement_speed || 0.1);
  
  // Get planet-specific colors for the elegant design
  const planetColors = {
    Sun: { bg: 'bg-yellow-100', hand: 'text-orange-500', text: 'text-orange-700' },
    Moon: { bg: 'bg-blue-100', hand: 'text-blue-500', text: 'text-blue-700' },
    Mars: { bg: 'bg-red-100', hand: 'text-red-500', text: 'text-red-700' },
    Mercury: { bg: 'bg-green-100', hand: 'text-green-500', text: 'text-green-700' },
    Jupiter: { bg: 'bg-purple-100', hand: 'text-purple-500', text: 'text-purple-700' },
    Venus: { bg: 'bg-pink-100', hand: 'text-pink-500', text: 'text-pink-700' },
    Saturn: { bg: 'bg-indigo-100', hand: 'text-indigo-500', text: 'text-indigo-700' },
    Rahu: { bg: 'bg-gray-100', hand: 'text-gray-500', text: 'text-gray-700' },
    Ketu: { bg: 'bg-slate-100', hand: 'text-slate-500', text: 'text-slate-700' }
  };

  const colors = planetColors[planet] || planetColors.Sun;

  return (
    <motion.div
      className={`${colors.bg} rounded-2xl p-6 shadow-lg border border-white/20 cursor-pointer select-none`}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onTap={() => {
        if (navigator.vibrate) {
          navigator.vibrate(50);
        }
      }}
    >
      {/* Planet Name */}
      <div className={`text-center mb-3 ${colors.text} font-bold text-lg`}>
        <span className={language === 'ta' ? 'tamil-text' : ''}>
          {planetName}
        </span>
        {data.is_retrograde && (
          <span className="ml-2 text-xs bg-red-500 text-white px-2 py-1 rounded-full">
            R
          </span>
        )}
      </div>
      
      {/* Degree and Rasi Info */}
      <div className={`text-center mb-4 ${colors.text} text-sm`}>
        {data.degree?.toFixed(2)}° • {currentRasi}
      </div>
      
      {/* Mini Clock */}
      <div className="mb-4">
        <MiniClock 
          degree={data.degree || 0} 
          planet={planet}
          isAnimating={isAnimating}
          isRetrograde={data.is_retrograde || false}
          handColor={colors.hand}
        />
      </div>
      
      {/* Next Transit Info */}
      <div className="text-center">
        <div className="text-xs text-gray-600 mb-1 font-medium">
          NEXT TRANSIT
        </div>
        <div className={`text-sm ${colors.text} font-bold mb-1`}>
          {timeToNext}
        </div>
        <div className="text-xs text-gray-500">
          → {((data.movement_speed || 0) * 24).toFixed(1)}°/day
        </div>
      </div>
    </motion.div>
  );
};

// Helper function to calculate detailed time to next rasi
const calculateTimeToNext = (currentDegree, movementSpeed) => {
  const degreesToNext = 30 - (currentDegree % 30);
  const daysToNext = degreesToNext / movementSpeed;
  
  if (daysToNext < 1) {
    const totalHours = daysToNext * 24;
    const hours = Math.floor(totalHours);
    const minutes = Math.floor((totalHours - hours) * 60);
    const seconds = Math.floor(((totalHours - hours) * 60 - minutes) * 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    } else {
      return `${seconds}s`;
    }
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

export default PlanetCell;
