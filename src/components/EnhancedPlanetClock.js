import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { fetchPlanetaryData } from '../services/supabase';
import { translations } from '../data/translations';

const EnhancedPlanetClock = () => {
  const [language, setLanguage] = useState('en');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [planetaryData, setPlanetaryData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dataSource, setDataSource] = useState('loading');

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Enhanced fallback data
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

  // Load data function
  const loadData = useCallback(async () => {
    try {
      console.log('🚀 Enhanced Planet Clock: Starting data load...');
      setIsLoading(true);
      setError(null);

      const data = await fetchPlanetaryData();
      console.log('📊 Enhanced Planet Clock: Data received:', data);

      if (data && Object.keys(data).length > 0) {
        setPlanetaryData(data);
        setDataSource('supabase');
        console.log('✅ Enhanced Planet Clock: Using Supabase data');
      } else {
        setPlanetaryData(fallbackData);
        setDataSource('fallback');
        console.log('📋 Enhanced Planet Clock: Using fallback data');
      }

      setIsLoading(false);
    } catch (err) {
      console.error('❌ Enhanced Planet Clock: Error loading data:', err);
      setError(err.message);
      setPlanetaryData(fallbackData);
      setDataSource('fallback');
      setIsLoading(false);
    }
  }, [fallbackData]);

  // Load data once on mount
  useEffect(() => {
    loadData();
  }, [loadData]);

  // Planet styling configuration
  const planetStyles = useMemo(() => ({
    Sun: {
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
      icon: '☉',
      shadow: '0 8px 32px rgba(251, 191, 36, 0.3)'
    },
    Moon: {
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
      icon: '☽',
      shadow: '0 8px 32px rgba(96, 165, 250, 0.3)'
    },
    Mars: {
      color: '#ef4444',
      gradient: 'linear-gradient(135deg, #f87171, #ef4444)',
      icon: '♂',
      shadow: '0 8px 32px rgba(248, 113, 113, 0.3)'
    },
    Mercury: {
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #34d399, #10b981)',
      icon: '☿',
      shadow: '0 8px 32px rgba(52, 211, 153, 0.3)'
    },
    Jupiter: {
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #a78bfa, #8b5cf6)',
      icon: '♃',
      shadow: '0 8px 32px rgba(167, 139, 250, 0.3)'
    },
    Venus: {
      color: '#ec4899',
      gradient: 'linear-gradient(135deg, #f472b6, #ec4899)',
      icon: '♀',
      shadow: '0 8px 32px rgba(244, 114, 182, 0.3)'
    },
    Saturn: {
      color: '#6b7280',
      gradient: 'linear-gradient(135deg, #9ca3af, #6b7280)',
      icon: '♄',
      shadow: '0 8px 32px rgba(156, 163, 175, 0.3)'
    },
    Rahu: {
      color: '#374151',
      gradient: 'linear-gradient(135deg, #4b5563, #374151)',
      icon: '☊',
      shadow: '0 8px 32px rgba(75, 85, 99, 0.3)'
    },
    Ketu: {
      color: '#92400e',
      gradient: 'linear-gradient(135deg, #b45309, #92400e)',
      icon: '☋',
      shadow: '0 8px 32px rgba(180, 83, 9, 0.3)'
    }
  }), []);

  const calculateTimeToNext = useCallback((currentDegree, movementSpeed, isRetrograde = false) => {
    if (typeof currentDegree !== 'number' || !movementSpeed || movementSpeed <= 0) {
      return 'Unknown';
    }

    // Calculate degrees to next rasi boundary
    let degreesToNext;
    if (isRetrograde) {
      // For retrograde planets, calculate degrees to previous rasi boundary
      degreesToNext = currentDegree % 30;
      if (degreesToNext === 0) {
        degreesToNext = 30; // Full rasi to go
      }
    } else {
      // For direct motion planets, calculate degrees to next rasi boundary
      degreesToNext = 30 - (currentDegree % 30);
    }

    // Calculate time based on actual movement speed
    const daysToNext = degreesToNext / Math.abs(movementSpeed);

    // Prioritize days first, then hours, then minutes
    if (daysToNext >= 30) {
      const months = Math.floor(daysToNext / 30);
      const remainingDays = Math.floor(daysToNext % 30);
      return remainingDays > 0 ? `${months}mo ${remainingDays}d` : `${months}mo`;
    } else if (daysToNext >= 1) {
      const days = Math.floor(daysToNext);
      const remainingHours = Math.floor((daysToNext - days) * 24);
      const remainingMinutes = Math.floor(((daysToNext - days) * 24 - remainingHours) * 60);

      // Format: "8d 2h 15m" or "8d 2h" or "8d 15m" or "8d"
      if (remainingHours > 0 && remainingMinutes > 0) {
        return `${days}d ${remainingHours}h ${remainingMinutes}m`;
      } else if (remainingHours > 0) {
        return `${days}d ${remainingHours}h`;
      } else if (remainingMinutes > 0) {
        return `${days}d ${remainingMinutes}m`;
      } else {
        return `${days}d`;
      }
    } else {
      // Less than 1 day - show hours and minutes only
      const totalHours = daysToNext * 24;
      const hours = Math.floor(totalHours);
      const minutes = Math.floor((totalHours - hours) * 60);

      if (hours > 0 && minutes > 0) {
        return `${hours}h ${minutes}m`;
      } else if (hours > 0) {
        return `${hours}h`;
      } else if (minutes <= 0) {
        return '< 1m';
      } else {
        return `${minutes}m`;
      }
    }
  }, []);

  const planetOrder = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          color: 'white',
          padding: '40px',
          borderRadius: '20px',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div style={{
            fontSize: '60px',
            marginBottom: '20px',
            animation: 'spin 2s linear infinite'
          }}>
            ☉
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '10px' }}>
            Loading Planetary Data
          </h2>
          <p style={{ fontSize: '16px', opacity: 0.8 }}>
            Connecting to Supabase...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      {/* Header */}
      <header style={{
        textAlign: 'center',
        marginBottom: '40px',
        color: 'white'
      }}>
        <h1 style={{
          fontSize: 'clamp(32px, 5vw, 48px)',
          fontWeight: '300',
          marginBottom: '10px',
          textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
        }}>
          {language === 'ta' ? 'நவக்கிரக கடிகாரங்கள்' : 'Planetary Clocks'}
        </h1>

        <div style={{
          fontSize: '16px',
          opacity: 0.9,
          marginBottom: '15px',
          fontFamily: 'ui-monospace, monospace'
        }}>
          {currentTime.toLocaleString(language === 'ta' ? 'ta-IN' : 'en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </div>

        {/* Status indicator with date info */}
        <div style={{
          display: 'inline-block',
          padding: '8px 16px',
          borderRadius: '20px',
          background: dataSource === 'supabase'
            ? 'rgba(16, 185, 129, 0.2)'
            : 'rgba(251, 191, 36, 0.2)',
          border: `1px solid ${dataSource === 'supabase' ? 'rgba(16, 185, 129, 0.5)' : 'rgba(251, 191, 36, 0.5)'}`,
          color: dataSource === 'supabase' ? '#10b981' : '#f59e0b',
          fontSize: '14px',
          fontWeight: '500',
          marginBottom: '20px'
        }}>
          {dataSource === 'supabase' ? (
            <>
              📡 Live from Supabase
              {planetaryData._metadata && (
                <>
                  <br />
                  <span style={{ fontSize: '12px', opacity: 0.8 }}>
                    {planetaryData._metadata.isCurrentDate ? '✅ Today' : '📅'} {planetaryData._metadata.date}
                  </span>
                </>
              )}
            </>
          ) : '📋 Demo Data'}
          {error && <span style={{ marginLeft: '8px', color: '#ef4444' }}>({error})</span>}
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {/* Language Toggle */}
          <div style={{
            display: 'inline-flex',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '25px',
            padding: '4px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            {['en', 'ta'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '600',
                  border: 'none',
                  cursor: 'pointer',
                  background: language === lang ? 'rgba(255, 255, 255, 0.3)' : 'transparent',
                  color: 'white',
                  transition: 'all 0.3s ease',
                  backdropFilter: language === lang ? 'blur(10px)' : 'none'
                }}
              >
                {lang === 'en' ? 'English' : 'தமிழ்'}
              </button>
            ))}
          </div>

          {/* Refresh Button */}
          <button
            onClick={loadData}
            disabled={isLoading}
            style={{
              padding: '10px 20px',
              borderRadius: '25px',
              fontSize: '14px',
              fontWeight: '600',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)',
              opacity: isLoading ? 0.6 : 1
            }}
            title="Refresh planetary data"
          >
            {isLoading ? '🔄' : '♻️'} {language === 'ta' ? 'புதுப்பி' : 'Refresh'}
          </button>
        </div>
      </header>

      {/* Planets Grid */}
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px',
        padding: '0 10px'
      }}>
        {planetOrder.map((planet, index) => {
          const data = planetaryData[planet];
          const style = planetStyles[planet];
          const planetName = translations.planets[planet]?.[language] || planet;
          const rasiName = translations.rasis[data?.current_rasi]?.[language] || data?.current_rasi || 'Unknown';

          // Skip if no data - render fallback instead
          if (!data) {
            return (
              <div
                key={planet}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '24px',
                  padding: '30px',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  textAlign: 'center',
                  opacity: 0.5
                }}
              >
                <h3 style={{ fontSize: '18px', marginBottom: '10px', color: '#f59e0b' }}>
                  {translations.planets[planet]?.[language] || planet}
                </h3>
                <p style={{ fontSize: '12px', opacity: 0.7 }}>No data available</p>
              </div>
            );
          }

          return (
            <div
              key={planet}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '24px',
                padding: '30px',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
                color: 'white',
                position: 'relative',
                overflow: 'hidden',
                transform: `translateY(${index * 20}px)`,
                animation: `slideUp 0.8s ease-out ${index * 0.1}s forwards`,
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 35px 70px rgba(0, 0, 0, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.2)';
              }}
            >
              {/* Decorative Elements */}
              <div style={{
                position: 'absolute',
                top: '-30px',
                right: '-30px',
                width: '80px',
                height: '80px',
                background: style?.gradient || '#6b7280',
                borderRadius: '50%',
                opacity: 0.1,
                filter: 'blur(20px)'
              }} />

              {/* Planet Header */}
              <div style={{ textAlign: 'center', marginBottom: '25px' }}>
                <div style={{
                  fontSize: '40px',
                  marginBottom: '10px',
                  textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
                }}>
                  {style?.icon || '☉'}
                </div>
                <h3 style={{
                  fontSize: '22px',
                  fontWeight: '700',
                  marginBottom: '8px',
                  background: style?.gradient || '#6b7280',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  filter: 'none'
                }}>
                  {planetName}
                  {data?.is_retrograde && (
                    <span style={{
                      marginLeft: '10px',
                      fontSize: '12px',
                      background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                      color: 'white',
                      padding: '4px 10px',
                      borderRadius: '15px',
                      fontWeight: '600'
                    }}>
                      ℞
                    </span>
                  )}
                </h3>
                <div style={{
                  fontSize: '14px',
                  opacity: 0.8,
                  fontWeight: '500'
                }}>
                  {(data?.degree || 0).toFixed(2)}° • {rasiName}
                </div>
              </div>

              {/* Enhanced Clock */}
              <div style={{
                position: 'relative',
                width: '240px',
                height: '240px',
                margin: '0 auto 35px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{
                  width: '160px',
                  height: '160px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  border: '3px solid rgba(255, 255, 255, 0.3)',
                  backdropFilter: 'blur(10px)',
                  position: 'relative',
                  boxShadow: 'inset 0 4px 8px rgba(0, 0, 0, 0.1), 0 8px 32px rgba(0, 0, 0, 0.2)'
                }}>
                  {/* Clock Markings with Degree Labels */}
                  {Array.from({ length: 12 }, (_, i) => {
                    const angle = i * 30;
                    const isMain = i % 3 === 0;
                    const radian = (angle - 90) * (Math.PI / 180);
                    const innerRadius = isMain ? 65 : 70;
                    const outerRadius = 75;
                    const labelRadius = 90; // Position labels outside clock
                    const x1 = 80 + innerRadius * Math.cos(radian);
                    const y1 = 80 + innerRadius * Math.sin(radian);
                    const x2 = 80 + outerRadius * Math.cos(radian);
                    const y2 = 80 + outerRadius * Math.sin(radian);
                    const labelX = 80 + labelRadius * Math.cos(radian);
                    const labelY = 80 + labelRadius * Math.sin(radian);

                    return (
                      <svg
                        key={angle}
                        width="200"
                        height="200"
                        style={{ position: 'absolute', inset: '-20px' }}
                      >
                        <line
                          x1={x1 + 20}
                          y1={y1 + 20}
                          x2={x2 + 20}
                          y2={y2 + 20}
                          stroke="rgba(255, 255, 255, 0.6)"
                          strokeWidth={isMain ? 2 : 1}
                        />
                        {/* Degree Labels - positioned outside clock with better spacing */}
                        {isMain && (
                          <text
                            x={labelX + 20}
                            y={labelY + 20}
                            fill="rgba(255, 255, 255, 0.9)"
                            fontSize="12"
                            fontWeight="600"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            style={{
                              fontFamily: 'ui-monospace, monospace',
                              textShadow: '0 2px 4px rgba(0, 0, 0, 0.8)',
                              pointerEvents: 'none'
                            }}
                          >
                            {angle === 0 ? '0°' : `${angle}°`}
                          </text>
                        )}
                      </svg>
                    );
                  })}

                  {/* Clock Hand */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: '4px',
                      height: '60px',
                      background: style?.gradient || '#6b7280',
                      borderRadius: '3px',
                      transformOrigin: '50% 100%',
                      transform: `translate(-50%, -100%) rotate(${((data?.degree || 0) / 30) * 360}deg)`,
                      transition: 'transform 2s cubic-bezier(0.4, 0, 0.2, 1)',
                      boxShadow: style?.shadow || '0 8px 32px rgba(107, 114, 128, 0.3)',
                      zIndex: 2
                    }}
                  />

                  {/* Center Hub */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: '16px',
                      height: '16px',
                      background: style?.gradient || '#6b7280',
                      borderRadius: '50%',
                      transform: 'translate(-50%, -50%)',
                      boxShadow: style?.shadow || '0 8px 32px rgba(107, 114, 128, 0.3)',
                      zIndex: 3
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: '8px',
                      height: '8px',
                      background: 'white',
                      borderRadius: '50%',
                      transform: 'translate(-50%, -50%)',
                      zIndex: 4
                    }}
                  />
                </div>
              </div>

              {/* Transit Information */}
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '12px',
                  opacity: 0.7,
                  marginBottom: '8px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  {language === 'ta' ? 'அடுத்த மாற்றம்' : 'Next Transit'}
                </div>
                <div style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  fontFamily: 'ui-monospace, monospace',
                  marginBottom: '6px'
                }}>
                  {calculateTimeToNext(data?.degree, data?.movement_speed, data?.is_retrograde)}
                </div>
                <div style={{
                  fontSize: '13px',
                  opacity: 0.6,
                  fontWeight: '500'
                }}>
                  {data?.is_retrograde ? '← Retrograde' : '→ Direct'} •{' '}
                  {Math.abs(data?.movement_speed || 0).toFixed(2)}°/day
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Global Styles */}
      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        * {
          box-sizing: border-box;
        }
      `}</style>

    </div>
  );
};

export default EnhancedPlanetClock;