import { createClient } from '@supabase/supabase-js';

// Supabase credentials (hardcoded for your project)
const supabaseUrl = 'https://ssxiyotwulpettflagna.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNzeGl5b3R3dWxwZXR0ZmxhZ25hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDUyMDA0MDksImV4cCI6MjA2MDc3NjQwOX0.epsYMAP-Uguule1dXwCyYRz1nld3g1A68nc8JG8WTGg';

console.log('🔗 Connecting to Supabase:', supabaseUrl);

export const supabase = createClient(supabaseUrl, supabaseKey);

// Mock data for development (remove when you have real Supabase data)
export const mockPlanetaryData = {
  Sun: {
    planet: 'Sun',
    current_rasi: 'Aries',
    next_rasi: 'Taurus',
    degree: 15.5,
    movement_speed: 1.0,
    timestamp: new Date().toISOString()
  },
  Moon: {
    planet: 'Moon',
    current_rasi: 'Cancer',
    next_rasi: 'Leo',
    degree: 8.2,
    movement_speed: 13.0,
    timestamp: new Date().toISOString()
  },
  Mars: {
    planet: 'Mars',
    current_rasi: 'Scorpio',
    next_rasi: 'Sagittarius',
    degree: 22.1,
    movement_speed: 0.5,
    timestamp: new Date().toISOString()
  },
  Mercury: {
    planet: 'Mercury',
    current_rasi: 'Gemini',
    next_rasi: 'Cancer',
    degree: 28.7,
    movement_speed: 1.5,
    timestamp: new Date().toISOString()
  },
  Jupiter: {
    planet: 'Jupiter',
    current_rasi: 'Pisces',
    next_rasi: 'Aries',
    degree: 4.3,
    movement_speed: 0.08,
    timestamp: new Date().toISOString()
  },
  Venus: {
    planet: 'Venus',
    current_rasi: 'Libra',
    next_rasi: 'Scorpio',
    degree: 12.8,
    movement_speed: 1.2,
    timestamp: new Date().toISOString()
  },
  Saturn: {
    planet: 'Saturn',
    current_rasi: 'Aquarius',
    next_rasi: 'Pisces',
    degree: 18.9,
    movement_speed: 0.05,
    timestamp: new Date().toISOString()
  },
  Rahu: {
    planet: 'Rahu',
    current_rasi: 'Aries',
    next_rasi: 'Taurus',
    degree: 6.4,
    movement_speed: 0.05,
    timestamp: new Date().toISOString()
  },
  Ketu: {
    planet: 'Ketu',
    current_rasi: 'Libra',
    next_rasi: 'Scorpio',
    degree: 6.4,
    movement_speed: 0.05,
    timestamp: new Date().toISOString()
  }
};

// Function to parse planetary data from your database structure
const parsePlanetaryData = (planetaryDataArray) => {
  console.log('🔍 Parsing planetary data array:', planetaryDataArray);

  const planetaryData = {};

  // Validate input data
  if (!Array.isArray(planetaryDataArray)) {
    console.error('Invalid planetary data: expected array, got:', typeof planetaryDataArray);
    return mockPlanetaryData;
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
    'Meena': 'Pisces',
    // Also handle English names directly
    'Aries': 'Aries',
    'Taurus': 'Taurus',
    'Gemini': 'Gemini',
    'Cancer': 'Cancer',
    'Leo': 'Leo',
    'Virgo': 'Virgo',
    'Libra': 'Libra',
    'Scorpio': 'Scorpio',
    'Sagittarius': 'Sagittarius',
    'Capricorn': 'Capricorn',
    'Aquarius': 'Aquarius',
    'Pisces': 'Pisces'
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
    console.log(`🌍 Processing planet ${index + 1}:`, planet);

    // Validate planet data structure
    if (!planet || !planet.name) {
      console.warn('❌ Invalid planet data - missing name:', planet);
      return;
    }

    // Skip non-planetary objects like Ascendant
    const planetName = planetMapping[planet.name];
    if (!planetName) {
      console.log(`⏭️ Skipping non-planet object: ${planet.name}`);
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

    console.log(`📍 ${planetName}: ${planet.degree.toFixed(2)}° in ${rasiName} (${currentRasi})`);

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
      'Rahu': -0.05, // Retrograde motion
      'Ketu': -0.05  // Retrograde motion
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

    console.log(`✅ Processed ${planetName}:`, planetaryData[planetName]);
  });

  console.log('📊 Final parsed data:', planetaryData);
  console.log(`🎯 Successfully parsed ${Object.keys(planetaryData).length} planets`);

  return planetaryData;
};

// Function to fetch planetary data from Supabase for current date
export const fetchPlanetaryData = async () => {
  console.log('🔄 Fetching planetary data from Supabase...');

  // Get current date in YYYY-MM-DD format
  const today = new Date();
  const currentDate = today.toISOString().split('T')[0];
  console.log('📅 Looking for data for date:', currentDate);

  try {
    // First try to get data for today's date
    let { data, error } = await supabase
      .from('daily_gochar')
      .select('planetary_data, date, last_updated')
      .eq('date', currentDate)
      .order('last_updated', { ascending: false })
      .limit(1);

    // If no data for today, get the most recent data
    if (!data || data.length === 0) {
      console.log('⚠️ No data found for today, fetching most recent data...');
      ({ data, error } = await supabase
        .from('daily_gochar')
        .select('planetary_data, date, last_updated')
        .order('date', { ascending: false })
        .limit(1));
    }

    if (error) {
      console.error('❌ Supabase error:', error);
      console.log('📊 Using fallback mock data');
      return mockPlanetaryData;
    }

    if (data && data.length > 0) {
      const record = data[0];
      console.log('✅ Raw data received from Supabase:', record);
      console.log('📅 Data date:', record.date);
      console.log('🕒 Last updated:', record.last_updated);

      const planetaryDataArray = record.planetary_data;
      console.log('🔍 Raw planetary data array:', planetaryDataArray);

      const parsedData = parsePlanetaryData(planetaryDataArray);
      console.log('✨ Parsed planetary data:', parsedData);
      console.log('📈 Planets loaded:', Object.keys(parsedData).length);

      // Add metadata to the parsed data
      parsedData._metadata = {
        date: record.date,
        lastUpdated: record.last_updated,
        isCurrentDate: record.date === currentDate
      };

      return parsedData;
    }

    console.log('⚠️ No data found in Supabase, using mock data');
    return mockPlanetaryData;
  } catch (error) {
    console.error('💥 Exception fetching planetary data:', error);
    console.log('📊 Using fallback mock data');
    return mockPlanetaryData;
  }
};

// Function to subscribe to real-time updates
export const subscribeToPlanetaryUpdates = (callback) => {
  if (!supabase) {
    console.log('No Supabase client available for subscriptions');
    return null;
  }

  return supabase
    .channel('daily_gochar')
    .on('postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'daily_gochar'
      },
      callback
    )
    .subscribe();
};
