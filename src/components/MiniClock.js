import React from 'react';
import { motion } from 'framer-motion';

const MiniClock = ({ degree, planet, isAnimating = true, isRetrograde = false, handColor = 'text-orange-500' }) => {
  // Convert degree to clock position (0° = 12 o'clock, 30° = 1 o'clock, etc.)
  const clockAngle = (degree * 12) - 90; // -90 to start from 12 o'clock position
  
  return (
    <div className="clock-dial relative">
      {/* Clock face with shadow */}
      <div className="relative w-20 h-20 mx-auto">
        <div className="absolute inset-0 bg-white rounded-full shadow-lg"></div>
        
        <svg width="80" height="80" className="absolute inset-0">
          {/* Clock markings */}
          <text x="40" y="12" textAnchor="middle" className="text-xs fill-gray-600 font-medium">0°</text>
          <text x="68" y="42" textAnchor="middle" className="text-xs fill-gray-600 font-medium">22.5°</text>
          <text x="12" y="42" textAnchor="middle" className="text-xs fill-gray-600 font-medium">7.5°</text>
          <text x="40" y="72" textAnchor="middle" className="text-xs fill-gray-600 font-medium">15°</text>
          
          {/* Current rasi marker (0°) */}
          <circle
            cx="40"
            cy="8"
            r="3"
            fill="#10b981"
            className="drop-shadow-sm"
          />
          
          {/* Planet hand */}
          <motion.line
            x1="40"
            y1="40"
            x2={40 + 25 * Math.cos((clockAngle * Math.PI) / 180)}
            y2={40 + 25 * Math.sin((clockAngle * Math.PI) / 180)}
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className={`${handColor} drop-shadow-sm`}
            animate={isAnimating ? {
              x2: 40 + 25 * Math.cos((clockAngle * Math.PI) / 180),
              y2: 40 + 25 * Math.sin((clockAngle * Math.PI) / 180)
            } : {}}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          
          {/* Retrograde indicator on hand */}
          {isRetrograde && (
            <circle
              cx={40 + 20 * Math.cos((clockAngle * Math.PI) / 180)}
              cy={40 + 20 * Math.sin((clockAngle * Math.PI) / 180)}
              r="2"
              fill="#ef4444"
              className="drop-shadow-sm"
            />
          )}
          
          {/* Center dot */}
          <circle
            cx="40"
            cy="40"
            r="3"
            fill="currentColor"
            className="drop-shadow-sm"
          />
        </svg>
      </div>
    </div>
  );
};

export default MiniClock;
