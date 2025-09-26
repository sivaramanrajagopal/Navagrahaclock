import React, { useState, useEffect } from 'react';
import EnhancedPlanetClock from './EnhancedPlanetClock';

// Your exact data structure from Supabase
const testData = [
  {"id":0,"name":"Sun","rasi":{"id":5,"lord":{"id":2,"name":"Mercury","vedic_name":"Budha"},"name":"Kanya"},"degree":6.769779159638631,"position":6,"longitude":156.76977915963863,"is_retrograde":false},
  {"id":1,"name":"Moon","rasi":{"id":5,"lord":{"id":2,"name":"Mercury","vedic_name":"Budha"},"name":"Kanya"},"degree":28.528773165285855,"position":6,"longitude":178.52877316528586,"is_retrograde":false},
  {"id":2,"name":"Mercury","rasi":{"id":5,"lord":{"id":2,"name":"Mercury","vedic_name":"Budha"},"name":"Kanya"},"degree":15.10463998805534,"position":6,"longitude":165.10463998805534,"is_retrograde":false},
  {"id":3,"name":"Venus","rasi":{"id":4,"lord":{"id":0,"name":"Sun","vedic_name":"Ravi"},"name":"Simha"},"degree":10.97443263649754,"position":5,"longitude":130.97443263649754,"is_retrograde":false},
  {"id":4,"name":"Mars","rasi":{"id":6,"lord":{"id":3,"name":"Venus","vedic_name":"Shukra"},"name":"Tula"},"degree":6.752878739189072,"position":7,"longitude":186.75287873918907,"is_retrograde":false},
  {"id":5,"name":"Jupiter","rasi":{"id":2,"lord":{"id":2,"name":"Mercury","vedic_name":"Budha"},"name":"Mithuna"},"degree":27.30456229730183,"position":3,"longitude":87.30456229730183,"is_retrograde":false},
  {"id":6,"name":"Saturn","rasi":{"id":11,"lord":{"id":5,"name":"Jupiter","vedic_name":"Guru"},"name":"Meena"},"degree":4.096493867904428,"position":12,"longitude":334.0964938679044,"is_retrograde":true},
  {"id":100,"name":"Ascendant","rasi":{"id":2,"lord":{"id":2,"name":"Mercury","vedic_name":"Budha"},"name":"Mithuna"},"degree":11.635262596435098,"position":3,"longitude":71.6352625964351,"is_retrograde":false},
  {"id":101,"name":"Rahu","rasi":{"id":10,"lord":{"id":6,"name":"Saturn","vedic_name":"Shani"},"name":"Kumbha"},"degree":23.208174259570796,"position":11,"longitude":323.2081742595708,"is_retrograde":true},
  {"id":102,"name":"Ketu","rasi":{"id":4,"lord":{"id":0,"name":"Sun","vedic_name":"Ravi"},"name":"Simha"},"degree":23.208174259570796,"position":5,"longitude":143.2081742595708,"is_retrograde":true}
];

// Import the parser from supabase service
const parsePlanetaryData = (planetaryDataArray) => {
  console.log('🔍 TEST: Parsing planetary data array:', planetaryDataArray);

  const planetaryData = {};

  // Validate input data
  if (!Array.isArray(planetaryDataArray)) {
    console.error('Invalid planetary data: expected array, got:', typeof planetaryDataArray);
    return {};
  }

  // Updated rasi mapping based on actual data structure
  const rasiNameMapping = {
    // Sanskrit/Vedic names to English
    'Mesha': 'Aries',
    'Vrishabha': 'Taurus',
    'Mithuna': 'Gemini',
    'Karka': 'Cancer',
    'Simha': 'Leo',
    'Kanya': 'Virgo',
    'Tula': 'Libra',
    'Vrishchika': 'Scorpio',
    'Dhanu': 'Sagittarius',
    'Makara': 'Capricorn',
    'Kumbha': 'Aquarius',
    'Meena': 'Pisces'
  };

  // Planet mapping - only include the 9 traditional planets we display
  const planetMapping = {
    'Sun': 'Sun',
    'Moon': 'Moon',
    'Mercury': 'Mercury',
    'Venus': 'Venus',
    'Mars': 'Mars',
    'Jupiter': 'Jupiter',
    'Saturn': 'Saturn',
    'Rahu': 'Rahu',
    'Ketu': 'Ketu'
  };

  planetaryDataArray.forEach((planet, index) => {
    console.log(`🌍 TEST: Processing planet ${index + 1}:`, planet);

    // Validate planet data structure
    if (!planet || !planet.name) {
      console.warn('❌ Invalid planet data - missing name:', planet);
      return;
    }

    // Skip non-planetary objects like Ascendant
    const planetName = planetMapping[planet.name];
    if (!planetName) {
      console.log(`⏭️ TEST: Skipping non-planet object: ${planet.name}`);
      return;
    }

    // Validate required fields
    if (!planet.rasi || typeof planet.degree !== 'number') {
      console.warn(`❌ Invalid data for ${planet.name}:`, {
        rasi: planet.rasi,
        degree: planet.degree,
        hasRasi: !!planet.rasi,
        degreeType: typeof planet.degree
      });
      return;
    }

    // Get rasi name
    const rasiName = planet.rasi.name || planet.rasi;
    const currentRasi = rasiNameMapping[rasiName] || rasiName;

    console.log(`📍 TEST: ${planetName}: ${planet.degree.toFixed(2)}° in ${rasiName} (${currentRasi})`);

    // Use the degree as provided (should be 0-30 within the rasi)
    const currentDegree = planet.degree;

    // Calculate next rasi based on current rasi
    const rasiOrder = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
                      'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
    const currentIndex = rasiOrder.indexOf(currentRasi);
    const nextRasi = rasiOrder[(currentIndex + 1) % 12] || 'Unknown';

    // Movement speeds (degrees per day) - realistic astronomical values
    const movementSpeeds = {
      'Sun': 1.0,
      'Moon': 13.0,
      'Mercury': 1.5,
      'Venus': 1.2,
      'Mars': 0.5,
      'Jupiter': 0.08,
      'Saturn': 0.05,
      'Rahu': 0.05,
      'Ketu': 0.05
    };

    planetaryData[planetName] = {
      planet: planetName,
      current_rasi: currentRasi,
      next_rasi: nextRasi,
      degree: currentDegree,
      movement_speed: Math.abs(movementSpeeds[planetName] || 0.1),
      timestamp: new Date().toISOString(),
      is_retrograde: Boolean(planet.is_retrograde),
      longitude: planet.longitude || 0,
      position: planet.position || 0
    };

    console.log(`✅ TEST: Processed ${planetName}:`, planetaryData[planetName]);
  });

  console.log('📊 TEST: Final parsed data:', planetaryData);
  console.log(`🎯 TEST: Successfully parsed ${Object.keys(planetaryData).length} planets`);

  return planetaryData;
};

const TestDataRenderer = () => {
  const [parsedData, setParsedData] = useState(null);

  useEffect(() => {
    console.log('🚀 TEST: Starting data parsing test...');
    const result = parsePlanetaryData(testData);
    setParsedData(result);
  }, []);

  if (!parsedData) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        fontFamily: 'system-ui'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🧪</div>
          <h2>Testing Data Parsing...</h2>
          <p>Check console for detailed logs</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{
        position: 'fixed',
        top: '10px',
        left: '10px',
        background: 'rgba(0,0,0,0.8)',
        color: 'white',
        padding: '10px',
        borderRadius: '8px',
        fontSize: '12px',
        zIndex: 1000,
        maxWidth: '300px'
      }}>
        <strong>🧪 Test Mode</strong><br/>
        Using your exact Supabase data<br/>
        Parsed {Object.keys(parsedData).length} planets<br/>
        <details style={{ marginTop: '8px' }}>
          <summary style={{ cursor: 'pointer' }}>View Parsed Data</summary>
          <pre style={{
            fontSize: '10px',
            marginTop: '8px',
            maxHeight: '200px',
            overflow: 'auto',
            background: 'rgba(255,255,255,0.1)',
            padding: '8px',
            borderRadius: '4px'
          }}>
            {JSON.stringify(parsedData, null, 2)}
          </pre>
        </details>
      </div>

      {/* Pass the parsed data to the component */}
      <TestEnhancedPlanetClock data={parsedData} />
    </div>
  );
};

// Modified version of EnhancedPlanetClock that accepts data as props
const TestEnhancedPlanetClock = ({ data }) => {
  const [language, setLanguage] = useState('en');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const translations = {
    planets: {
      Sun: { ta: "சூரியன்", en: "Sun" },
      Moon: { ta: "சந்திரன்", en: "Moon" },
      Mars: { ta: "செவ்வாய்", en: "Mars" },
      Mercury: { ta: "புதன்", en: "Mercury" },
      Jupiter: { ta: "வியாழன்", en: "Jupiter" },
      Venus: { ta: "வெள்ளி", en: "Venus" },
      Saturn: { ta: "சனி", en: "Saturn" },
      Rahu: { ta: "ராகு", en: "Rahu" },
      Ketu: { ta: "கேது", en: "Ketu" }
    },
    rasis: {
      Aries: { ta: "மேஷம்", en: "Aries", symbol: "♈" },
      Taurus: { ta: "ரிஷபம்", en: "Taurus", symbol: "♉" },
      Gemini: { ta: "மிதுனம்", en: "Gemini", symbol: "♊" },
      Cancer: { ta: "கடகம்", en: "Cancer", symbol: "♋" },
      Leo: { ta: "சிம்மம்", en: "Leo", symbol: "♌" },
      Virgo: { ta: "கன்னி", en: "Virgo", symbol: "♍" },
      Libra: { ta: "துலாம்", en: "Libra", symbol: "♎" },
      Scorpio: { ta: "விருச்சிகம்", en: "Scorpio", symbol: "♏" },
      Sagittarius: { ta: "தனுசு", en: "Sagittarius", symbol: "♐" },
      Capricorn: { ta: "மகரம்", en: "Capricorn", symbol: "♑" },
      Aquarius: { ta: "கும்பம்", en: "Aquarius", symbol: "♒" },
      Pisces: { ta: "மீனம்", en: "Pisces", symbol: "♓" }
    }
  };

  // Rest of the component logic similar to EnhancedPlanetClock but using the passed data
  const planetOrder = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      paddingTop: '80px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <header style={{ textAlign: 'center', marginBottom: '40px', color: 'white' }}>
        <h1 style={{ fontSize: '36px', fontWeight: '300', marginBottom: '10px' }}>
          {language === 'ta' ? 'நவக்கிரக கடிகாரங்கள்' : 'Planetary Clocks - Test Mode'}
        </h1>
        <div style={{ fontSize: '14px', opacity: 0.8, marginBottom: '20px' }}>
          {currentTime.toLocaleString()} • Using your Supabase data
        </div>
      </header>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px'
      }}>
        {planetOrder.map((planet, index) => {
          const planetData = data[planet];
          if (!planetData) return null;

          const planetName = translations.planets[planet]?.[language] || planet;
          const rasiName = translations.rasis[planetData.current_rasi]?.[language] || planetData.current_rasi;

          return (
            <div
              key={planet}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '24px',
                padding: '30px',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: 'white',
                textAlign: 'center'
              }}
            >
              <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>
                {planetName}
                {planetData.is_retrograde && (
                  <span style={{
                    marginLeft: '8px',
                    fontSize: '12px',
                    background: '#ef4444',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '12px'
                  }}>
                    R
                  </span>
                )}
              </h3>
              <div style={{ fontSize: '14px', opacity: 0.8, marginBottom: '20px' }}>
                {planetData.degree.toFixed(2)}° • {rasiName}
              </div>

              <div style={{
                width: '120px',
                height: '120px',
                border: '3px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '50%',
                margin: '0 auto 20px',
                position: 'relative'
              }}>
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '3px',
                    height: '45px',
                    background: 'white',
                    transformOrigin: '50% 100%',
                    transform: `translate(-50%, -100%) rotate(${(planetData.degree / 30) * 360}deg)`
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
                    transform: 'translate(-50%, -50%)'
                  }}
                />
              </div>

              <div style={{ fontSize: '12px', opacity: 0.7 }}>
                Speed: {planetData.movement_speed.toFixed(2)}°/day
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TestDataRenderer;