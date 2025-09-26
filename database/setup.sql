-- Planet Clock Database Setup for Supabase
-- This script creates the necessary tables and sample data

-- Create the planetary_transits table
CREATE TABLE IF NOT EXISTS planetary_transits (
  id SERIAL PRIMARY KEY,
  planet TEXT NOT NULL,
  current_rasi TEXT NOT NULL,
  next_rasi TEXT NOT NULL,
  degree DECIMAL(5,2) NOT NULL CHECK (degree >= 0 AND degree < 30),
  movement_speed DECIMAL(5,2) NOT NULL CHECK (movement_speed > 0),
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on planet for faster queries
CREATE INDEX IF NOT EXISTS idx_planetary_transits_planet ON planetary_transits(planet);

-- Create an index on timestamp for time-based queries
CREATE INDEX IF NOT EXISTS idx_planetary_transits_timestamp ON planetary_transits(timestamp);

-- Create a function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create a trigger to automatically update the updated_at column
CREATE TRIGGER update_planetary_transits_updated_at 
    BEFORE UPDATE ON planetary_transits 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data (you can replace this with real planetary data)
INSERT INTO planetary_transits (planet, current_rasi, next_rasi, degree, movement_speed) VALUES
('Sun', 'Aries', 'Taurus', 15.5, 1.0),
('Moon', 'Cancer', 'Leo', 8.2, 13.0),
('Mars', 'Scorpio', 'Sagittarius', 22.1, 0.5),
('Mercury', 'Gemini', 'Cancer', 28.7, 1.5),
('Jupiter', 'Pisces', 'Aries', 4.3, 0.08),
('Venus', 'Libra', 'Scorpio', 12.8, 1.2),
('Saturn', 'Aquarius', 'Pisces', 18.9, 0.05),
('Rahu', 'Aries', 'Taurus', 6.4, 0.05),
('Ketu', 'Libra', 'Scorpio', 6.4, 0.05)
ON CONFLICT DO NOTHING;

-- Create a view for the latest planetary positions
CREATE OR REPLACE VIEW latest_planetary_positions AS
SELECT DISTINCT ON (planet)
  planet,
  current_rasi,
  next_rasi,
  degree,
  movement_speed,
  timestamp
FROM planetary_transits
ORDER BY planet, timestamp DESC;

-- Enable Row Level Security (RLS) for better security
ALTER TABLE planetary_transits ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows read access to all users
CREATE POLICY "Allow read access to all users" ON planetary_transits
  FOR SELECT USING (true);

-- Create a policy that allows insert/update for authenticated users
CREATE POLICY "Allow insert/update for authenticated users" ON planetary_transits
  FOR ALL USING (auth.role() = 'authenticated');

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON planetary_transits TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON planetary_transits TO authenticated;
GRANT USAGE, SELECT ON SEQUENCE planetary_transits_id_seq TO authenticated;
