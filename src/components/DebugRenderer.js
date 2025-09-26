import React, { useState, useEffect } from 'react';
import { fetchPlanetaryData } from '../services/supabase';
import { translations } from '../data/translations';

const DebugRenderer = () => {
  const [planetaryData, setPlanetaryData] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('🔍 DEBUG: Starting data load...');
        const data = await fetchPlanetaryData();
        console.log('🔍 DEBUG: Raw data received:', data);
        console.log('🔍 DEBUG: Data keys:', Object.keys(data || {}));

        setPlanetaryData(data);
        setIsLoading(false);

        // Log each planet's data in detail
        Object.entries(data || {}).forEach(([planet, planetData]) => {
          console.log(`🔍 DEBUG: ${planet} data:`, planetData);
          console.log(`🔍 DEBUG: ${planet} rasi lookup:`, {
            current_rasi: planetData.current_rasi,
            translation: translations.rasis[planetData.current_rasi],
            hasTranslation: !!translations.rasis[planetData.current_rasi]
          });
        });

      } catch (error) {
        console.error('🔍 DEBUG: Error:', error);
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  if (isLoading) {
    return <div style={{padding: '20px', fontFamily: 'monospace'}}>Loading debug data...</div>;
  }

  const planetOrder = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];

  return (
    <div style={{
      padding: '20px',
      fontFamily: 'monospace',
      background: '#000',
      color: '#0f0',
      minHeight: '100vh'
    }}>
      <h1>🔍 DEBUG MODE</h1>

      <h2>📊 Raw Data Summary:</h2>
      <pre style={{background: '#111', padding: '10px', overflow: 'auto'}}>
        {JSON.stringify(planetaryData, null, 2)}
      </pre>

      <h2>🎯 Planet Analysis:</h2>
      {planetOrder.map(planet => {
        const data = planetaryData[planet];
        const hasData = !!data;
        const rasiTranslation = data ? translations.rasis[data.current_rasi] : null;

        return (
          <div key={planet} style={{
            margin: '10px 0',
            padding: '10px',
            border: hasData ? '1px solid #0f0' : '1px solid #f00',
            background: hasData ? '#001100' : '#110000'
          }}>
            <h3>{planet} {hasData ? '✅' : '❌'}</h3>
            {hasData ? (
              <div>
                <p>Rasi: {data.current_rasi} ({data.current_rasi || 'MISSING'})</p>
                <p>Degree: {data.degree}°</p>
                <p>Retrograde: {data.is_retrograde ? 'Yes' : 'No'}</p>
                <p>Translation Available: {rasiTranslation ? 'Yes ✅' : 'No ❌'}</p>
                <p>Expected English: {rasiTranslation?.en || 'UNKNOWN'}</p>
                <p>Expected Tamil: {rasiTranslation?.ta || 'UNKNOWN'}</p>
                <p>Symbol: {rasiTranslation?.symbol || 'UNKNOWN'}</p>
              </div>
            ) : (
              <p style={{color: '#f00'}}>NO DATA FOUND</p>
            )}
          </div>
        );
      })}

      <h2>📚 Available Rasi Translations:</h2>
      <div style={{background: '#111', padding: '10px'}}>
        {Object.entries(translations.rasis).map(([key, value]) => (
          <div key={key}>
            <strong>{key}</strong>: {value.en} / {value.ta} {value.symbol}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DebugRenderer;