import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PlanetCell from './PlanetCell';
import LanguageToggle from './LanguageToggle';
import { fetchPlanetaryData, subscribeToPlanetaryUpdates } from '../services/supabase';

const PlanetClock = () => {
  const [language, setLanguage] = useState('en');
  const [planetaryData, setPlanetaryData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // Planet order for 3x3 grid
  const planetOrder = [
    'Sun', 'Moon', 'Mars',
    'Mercury', 'Jupiter', 'Venus',
    'Saturn', 'Rahu', 'Ketu'
  ];

  useEffect(() => {
    loadPlanetaryData();
    
    // Set up real-time subscription
    const subscription = subscribeToPlanetaryUpdates((payload) => {
      console.log('Real-time update:', payload);
      loadPlanetaryData();
    });

    // Auto-refresh every 5 minutes
    const autoRefreshInterval = setInterval(() => {
      loadPlanetaryData(true);
    }, 5 * 60 * 1000);

    return () => {
      subscription.unsubscribe();
      clearInterval(autoRefreshInterval);
    };
  }, []);

  const loadPlanetaryData = async (isRefresh = false) => {
    if (isRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError(null);
    
    try {
      const data = await fetchPlanetaryData();
      setPlanetaryData(data);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error loading planetary data:', error);
      setError('Failed to load planetary data. Please try again.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
  };

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating);
  };

  const handleRefresh = () => {
    loadPlanetaryData(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-vedic-gold text-4xl mb-4">☉</div>
          <div className="text-vedic-gold text-xl font-semibold">Loading Planetary Data...</div>
          <div className="text-gray-400 text-sm mt-2">Fetching cosmic positions</div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Planet Clock
          </h1>
          <p className="text-gray-600 text-lg">
            {language === 'ta' ? 'வேத ஜோதிட கிரக நிலை' : 'Vedic Planetary Transit Visualization'}
          </p>
        </motion.div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <LanguageToggle 
            language={language} 
            onLanguageChange={handleLanguageChange} 
          />
          
          <div className="flex items-center space-x-3">
            {/* Refresh Button */}
            <motion.button
              className="px-3 py-2 rounded-lg font-medium transition-all duration-300 bg-vedic-gold text-vedic-dark hover:bg-vedic-gold/80"
              onClick={handleRefresh}
              disabled={isRefreshing}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isRefreshing ? '🔄' : '🔄'} Refresh
            </motion.button>
            
            {/* Animation Toggle */}
            <motion.button
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                isAnimating 
                  ? 'bg-vedic-green text-white' 
                  : 'bg-gray-700 text-gray-300'
              }`}
              onClick={toggleAnimation}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isAnimating ? '⏸️ Pause' : '▶️ Animate'}
            </motion.button>
          </div>
        </div>

        {/* Status Bar */}
        <div className="flex justify-between items-center mb-6 text-sm">
          <div className="text-gray-500">
            {lastUpdated && (
              <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
            )}
          </div>
          {error && (
            <div className="text-red-600 bg-red-100 px-3 py-1 rounded">
              {error}
            </div>
          )}
        </div>

        {/* Planet Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {planetOrder.map((planet, index) => (
            <motion.div
              key={planet}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <PlanetCell
                planet={planet}
                data={planetaryData[planet]}
                language={language}
                isAnimating={isAnimating}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Legend */}
        <motion.div
          className="mt-12 bg-gray-100 rounded-xl p-6 border border-gray-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
            {language === 'ta' ? 'விளக்கம்' : 'Legend'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-green-600 mb-2">🟢 {language === 'ta' ? 'சுப கிரகங்கள்' : 'Benefic Planets'}</div>
              <div className="text-gray-600">
                {language === 'ta' ? 'சூரியன், சந்திரன், வியாழன், வெள்ளி' : 'Sun, Moon, Jupiter, Venus'}
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-red-600 mb-2">🔴 {language === 'ta' ? 'பாப கிரகங்கள்' : 'Malefic Planets'}</div>
              <div className="text-gray-600">
                {language === 'ta' ? 'செவ்வாய், சனி, ராகு, கேது' : 'Mars, Saturn, Rahu, Ketu'}
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-yellow-600 mb-2">🟡 {language === 'ta' ? 'நடுநிலை கிரகம்' : 'Neutral Planet'}</div>
              <div className="text-gray-600">
                {language === 'ta' ? 'புதன்' : 'Mercury'}
              </div>
            </div>
          </div>
          
          <div className="mt-4 text-center text-xs text-gray-600">
            <div className="mb-2">
              <span className="text-green-600">●</span> {language === 'ta' ? 'தற்போதைய ராசி தொடக்கம்' : 'Current Rasi Start'} | 
              <span className="text-red-600 ml-2">●</span> {language === 'ta' ? 'அடுத்த ராசி தொடக்கம்' : 'Next Rasi Start'}
            </div>
            <div className="mb-2">
              <span className="text-red-600 font-bold">R</span> {language === 'ta' ? 'வேகுலோமம் (பின்னோக்கு)' : 'Retrograde Motion'}
            </div>
            <div>
              {language === 'ta' ? 'கிரகத்தின் கை அதன் தற்போதைய டிகிரியை காட்டுகிறது' : 'Planet hand shows current degree position'}
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="text-center mt-8 text-gray-600 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          {language === 'ta' ? 'வேத ஜோதிடத்தின் அடிப்படையில் கிரக நிலைகள்' : 'Planetary positions based on Vedic Astrology'}
        </motion.div>
      </div>
    </div>
  );
};

export default PlanetClock;
