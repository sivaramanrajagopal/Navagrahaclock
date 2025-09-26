# Planet Clock - Vedic Astrology Visualization

A beautiful React application that visualizes the movement of the nine planets (Navagrahas) in Vedic astrology, displaying their daily progress towards the next rāśi (zodiac sign) in a 3x3 grid layout.

## Features

- 🌟 **3x3 Grid Layout**: Each planet gets its own cell with a mini clock dial
- 🕐 **Mini Clock Dials**: Visual representation of planetary degrees within current rāśi
- 🌍 **Bilingual Support**: Tamil and English language toggle
- 🎨 **Vedic Design**: Authentic colors and symbols for each planet
- 📱 **Mobile Friendly**: Responsive design that works on all devices
- ⚡ **Real-time Updates**: Live data from Supabase database
- 🎭 **Smooth Animations**: Framer Motion powered transitions
- 🎯 **Color Coding**: Benefic (green), Malefic (red), Neutral (blue) planets

## Planets Included

1. **Sun** (சூரியன்) - Benefic
2. **Moon** (சந்திரன்) - Benefic  
3. **Mars** (செவ்வாய்) - Malefic
4. **Mercury** (புதன்) - Neutral
5. **Jupiter** (வியாழன்) - Benefic
6. **Venus** (வெள்ளி) - Benefic
7. **Saturn** (சனி) - Malefic
8. **Rahu** (ராகு) - Malefic
9. **Ketu** (கேது) - Malefic

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Planet-Clock
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Add your Supabase credentials to `.env`:
```
REACT_APP_SUPABASE_URL=your-supabase-project-url
REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key
```

5. Start the development server:
```bash
npm start
```

## Supabase Database Schema

Create a table called `planetary_transits` with the following structure:

```sql
CREATE TABLE planetary_transits (
  id SERIAL PRIMARY KEY,
  planet TEXT NOT NULL,
  current_rasi TEXT NOT NULL,
  next_rasi TEXT NOT NULL,
  degree DECIMAL(5,2) NOT NULL,
  movement_speed DECIMAL(5,2) NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Technologies Used

- **React 18** - Frontend framework
- **TailwindCSS** - Styling and responsive design
- **Framer Motion** - Animations and transitions
- **Supabase** - Backend database and real-time updates
- **Noto Sans Tamil** - Tamil font support

## Design Philosophy

The application follows Vedic astrology principles:

- **Clock Dial**: 0° represents the start of current rāśi, 30° represents the next rāśi
- **Planet Hand**: Shows current degree position within the rāśi
- **Color Coding**: Traditional Vedic colors for each planet
- **Movement Speed**: Visual indicators for fast/slow moving planets
- **Bilingual Support**: Authentic Tamil names alongside English

## Customization

### Adding New Languages
Edit `src/data/translations.js` to add support for additional languages.

### Modifying Planet Properties
Update `planetProperties` in `src/data/translations.js` to change colors, icons, or classifications.

### Styling
Modify `tailwind.config.js` to customize the Vedic color palette and animations.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Vedic astrology principles and traditional knowledge
- Tamil language support and cultural authenticity
- Modern web technologies for beautiful user experience
