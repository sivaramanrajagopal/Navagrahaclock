import React from 'react';
import { motion } from 'framer-motion';

const LanguageToggle = ({ language, onLanguageChange }) => {
  return (
    <div className="flex items-center space-x-2 mb-6">
      <span className="text-sm text-gray-400">Language:</span>
      <div className="flex bg-vedic-dark rounded-lg p-1 border border-gray-700">
        <motion.button
          className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-300 ${
            language === 'en' 
              ? 'bg-vedic-gold text-vedic-dark' 
              : 'text-gray-400 hover:text-vedic-gold'
          }`}
          onClick={() => onLanguageChange('en')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🇬🇧 English
        </motion.button>
        <motion.button
          className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-300 ${
            language === 'ta' 
              ? 'bg-vedic-gold text-vedic-dark' 
              : 'text-gray-400 hover:text-vedic-gold'
          }`}
          onClick={() => onLanguageChange('ta')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🇮🇳 தமிழ்
        </motion.button>
      </div>
    </div>
  );
};

export default LanguageToggle;
