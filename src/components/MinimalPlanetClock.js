import React, { useState, useEffect } from 'react';
import { fetchPlanetaryData } from '../services/supabase';
import { translations, planetProperties } from '../data/translations';

const MinimalPlanetClock = () => {
  const [language, setLanguage] = useState('en');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('🚀 Starting to load planetary data...');
        setLoading(true);

        const result = await fetchPlanetaryData();
        console.log('📊 Data received from fetchPlanetaryData:', result);
        console.log('🔢 Number of planets loaded:', Object.keys(result || {}).length);

        setData(result);
        setLoading(false);

        console.log('✅ Data loading completed successfully');
      } catch (error) {
        console.error('❌ Error loading data:', error);
        console.error('📋 Error details:', error.message, error.stack);
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 50%, #f3e8ff 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>☉</div>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#4f46e5' }}>
            Loading Planetary Data...
          </div>
          <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
            Fetching from Supabase database
          </div>
        </div>
      </div>
    );
  }

  const planets = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
  
  // Enhanced colors and styling
  const getPlanetStyle = (planet) => {
    const planetColors = {
      Sun: { color: '#f59e0b', icon: '☉', nature: 'benefic' },
      Moon: { color: '#3b82f6', icon: '☽', nature: 'benefic' },
      Mars: { color: '#ef4444', icon: '♂', nature: 'malefic' },
      Mercury: { color: '#10b981', icon: '☿', nature: 'neutral' },
      Jupiter: { color: '#8b5cf6', icon: '♃', nature: 'benefic' },
      Venus: { color: '#ec4899', icon: '♀', nature: 'benefic' },
      Saturn: { color: '#6b7280', icon: '♄', nature: 'malefic' },
      Rahu: { color: '#374151', icon: '☊', nature: 'malefic' },
      Ketu: { color: '#4b5563', icon: '☋', nature: 'malefic' }
    };

    const planetData = planetColors[planet] || { color: '#6b7280', icon: '☉', nature: 'neutral' };
    return planetData;
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 50%, #f3e8ff 100%)',
      padding: '20px'
    }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ 
          fontSize: '36px', 
          fontWeight: '300', 
          color: '#1f2937', 
          marginBottom: '8px' 
        }}>
          {language === 'ta' ? 'நவக்கிரக கடிகாரங்கள்' : 'Planetary Clocks'}
        </h1>
        <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '20px' }}>
          {new Date().toLocaleString()}
        </div>
        <div style={{ fontSize: '12px', color: '#9ca3af' }}>
          📡 Live data from Supabase
        </div>
        {data && (
          <div style={{ 
            fontSize: '10px', 
            color: '#10b981', 
            marginTop: '4px',
            background: 'rgba(16, 185, 129, 0.1)',
            padding: '4px 8px',
            borderRadius: '12px',
            display: 'inline-block'
          }}>
            ✅ Connected to Supabase • {Object.keys(data).length} planets loaded
          </div>
        )}
        
        {/* Language Toggle */}
        <div style={{ 
          display: 'inline-flex', 
          background: 'white', 
          borderRadius: '25px', 
          padding: '4px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          marginTop: '16px'
        }}>
          <button
            onClick={() => setLanguage('en')}
            style={{
              padding: '8px 24px',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: '500',
              border: 'none',
              cursor: 'pointer',
              background: language === 'en' ? '#4f46e5' : 'transparent',
              color: language === 'en' ? 'white' : '#6b7280',
              transition: 'all 0.3s'
            }}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('ta')}
            style={{
              padding: '8px 24px',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: '500',
              border: 'none',
              cursor: 'pointer',
              background: language === 'ta' ? '#4f46e5' : 'transparent',
              color: language === 'ta' ? 'white' : '#6b7280',
              transition: 'all 0.3s'
            }}
          >
            தமிழ்
          </button>
        </div>
      </div>

      {/* Grid */}
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '28px',
        padding: '0 20px'
      }}>
        {planets.map((planet, index) => {
          const planetData = data?.[planet];
          const style = getPlanetStyle(planet);
          const planetName = translations.planets[planet]?.[language] || planet;
          const rasiName = translations.rasis[planetData?.current_rasi]?.[language] || planetData?.current_rasi;
          
          // Calculate time to next rasi
          const calculateTimeToNext = (degree, speed) => {
            if (!degree || !speed) return 'Unknown';
            const degreesToNext = 30 - (degree % 30);
            const daysToNext = degreesToNext / Math.abs(speed);
            
            if (daysToNext < 1) {
              const hours = Math.floor(daysToNext * 24);
              const minutes = Math.floor(((daysToNext * 24) - hours) * 60);
              return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
            } else if (daysToNext < 30) {
              const days = Math.floor(daysToNext);
              const hours = Math.floor((daysToNext - days) * 24);
              return hours > 0 ? `${days}d ${hours}h` : `${days}d`;
            } else {
              const months = Math.floor(daysToNext / 30);
              const days = Math.floor(daysToNext % 30);
              return days > 0 ? `${months}m ${days}d` : `${months}m`;
            }
          };
          
          return (
            <div
              key={planet}
              style={{
                background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
                borderRadius: '28px',
                padding: '28px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.8)',
                opacity: 0,
                animation: `fadeIn 0.8s ease-out ${index * 0.15}s forwards`,
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Decorative background pattern */}
              <div style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '100px',
                height: '100px',
                background: `radial-gradient(circle, ${style.color}20 0%, transparent 70%)`,
                borderRadius: '50%',
                opacity: 0.3
              }} />
              
              {/* Planet Icon and Name */}
              <div style={{ textAlign: 'center', marginBottom: '20px', position: 'relative', zIndex: 1 }}>
                <div style={{ 
                  fontSize: '32px', 
                  marginBottom: '8px',
                  filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                }}>
                  {style.icon}
                </div>
                <h3 style={{ 
                  fontSize: '20px', 
                  fontWeight: '700', 
                  color: '#1f2937',
                  marginBottom: '6px',
                  fontFamily: language === 'ta' ? 'system-ui, -apple-system, sans-serif' : 'inherit'
                }}>
                  {planetName}
                  {planetData?.is_retrograde && (
                    <span style={{
                      marginLeft: '8px',
                      fontSize: '10px',
                      background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                      color: 'white',
                      padding: '3px 8px',
                      borderRadius: '12px',
                      fontWeight: '600',
                      boxShadow: '0 2px 4px rgba(239, 68, 68, 0.3)'
                    }}>
                      R
                    </span>
                  )}
                </h3>
                <div style={{ 
                  fontSize: '13px', 
                  color: '#6b7280',
                  fontWeight: '500'
                }}>
                  {planetData?.degree?.toFixed(2)}° • {rasiName}
                </div>
              </div>

              {/* Enhanced Clock */}
              <div style={{ 
                position: 'relative', 
                width: '180px', 
                height: '180px', 
                margin: '0 auto 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{
                  width: '140px',
                  height: '140px',
                  background: 'linear-gradient(145deg, #ffffff, #f1f5f9)',
                  borderRadius: '50%',
                  boxShadow: 'inset 0 4px 8px rgba(0, 0, 0, 0.1), 0 8px 16px rgba(0, 0, 0, 0.1)',
                  border: '3px solid #e2e8f0',
                  position: 'relative'
                }}>
                {/* Clock markings */}
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => {
                  const isMain = i % 3 === 0;
                  const radian = (angle - 90) * (Math.PI / 180);
                  const innerRadius = isMain ? 60 : 65;
                  const outerRadius = 70;
                  const x1 = 70 + innerRadius * Math.cos(radian);
                  const y1 = 70 + innerRadius * Math.sin(radian);
                  const x2 = 70 + outerRadius * Math.cos(radian);
                  const y2 = 70 + outerRadius * Math.sin(radian);
                  
                  return (
                    <div key={angle} style={{ position: 'absolute', inset: 0 }}>
                      <svg width="140" height="140" style={{ position: 'absolute', inset: 0 }}>
                        <line
                          x1={x1} y1={y1} x2={x2} y2={y2}
                          stroke={isMain ? '#374151' : '#9ca3af'}
                          strokeWidth={isMain ? 2 : 1}
                        />
                      </svg>
                    </div>
                  );
                })}
                
                {/* Degree labels - positioned outside the clock */}
                <div style={{ position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)', fontSize: '9px', fontWeight: '600', color: '#6b7280', background: 'white', padding: '2px 4px', borderRadius: '4px' }}>0°</div>
                <div style={{ position: 'absolute', right: '-25px', top: '50%', transform: 'translateY(-50%)', fontSize: '9px', fontWeight: '600', color: '#6b7280', background: 'white', padding: '2px 4px', borderRadius: '4px' }}>7.5°</div>
                <div style={{ position: 'absolute', bottom: '-20px', left: '50%', transform: 'translateX(-50%)', fontSize: '9px', fontWeight: '600', color: '#6b7280', background: 'white', padding: '2px 4px', borderRadius: '4px' }}>15°</div>
                <div style={{ position: 'absolute', left: '-25px', top: '50%', transform: 'translateY(-50%)', fontSize: '9px', fontWeight: '600', color: '#6b7280', background: 'white', padding: '2px 4px', borderRadius: '4px' }}>22.5°</div>
                
                {/* Clock Hand */}
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '3px',
                    height: '50px',
                    background: `linear-gradient(180deg, ${style.color}, ${style.color}CC)`,
                    borderRadius: '2px',
                    transformOrigin: '50% 100%',
                    transform: `translate(-50%, -100%) rotate(${((planetData?.degree || 0) / 30) * 360}deg)`,
                    transition: 'transform 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                    zIndex: 2
                  }}
                />
                
                {/* Center Hub */}
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '12px',
                    height: '12px',
                    background: `linear-gradient(135deg, ${style.color}, ${style.color}CC)`,
                    borderRadius: '50%',
                    transform: 'translate(-50%, -50%)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                    zIndex: 3
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '6px',
                    height: '6px',
                    background: 'white',
                    borderRadius: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 4
                  }}
                />
                </div>
              </div>

              {/* Enhanced Info */}
              <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <div style={{ 
                  fontSize: '11px', 
                  color: '#6b7280', 
                  marginBottom: '6px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  {language === 'ta' ? 'அடுத்த மாற்றம்' : 'Next Transit'}
                </div>
                <div style={{ 
                  fontSize: '16px', 
                  fontWeight: '700', 
                  color: '#1f2937',
                  fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
                  marginBottom: '4px'
                }}>
                  {calculateTimeToNext(planetData?.degree, planetData?.movement_speed)}
                </div>
                <div style={{ 
                  fontSize: '12px', 
                  color: '#9ca3af', 
                  fontWeight: '500'
                }}>
                  {planetData?.is_retrograde ? '←' : '→'} {Math.abs(planetData?.movement_speed || 0).toFixed(2)}°/day
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default MinimalPlanetClock;
