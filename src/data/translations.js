export const translations = {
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
    // English names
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
    Pisces: { ta: "மீனம்", en: "Pisces", symbol: "♓" },

    // Sanskrit/Vedic names from your actual data
    Mesha: { ta: "மேஷம்", en: "Aries", symbol: "♈" },
    Vrishabha: { ta: "ரிஷபம்", en: "Taurus", symbol: "♉" },
    Mithuna: { ta: "மிதுனம்", en: "Gemini", symbol: "♊" },
    Karka: { ta: "கடகம்", en: "Cancer", symbol: "♋" },
    Simha: { ta: "சிம்மம்", en: "Leo", symbol: "♌" },
    Kanya: { ta: "கன்னி", en: "Virgo", symbol: "♍" },
    Tula: { ta: "துலாம்", en: "Libra", symbol: "♎" },
    Vrishchika: { ta: "விருச்சிகம்", en: "Scorpio", symbol: "♏" },
    Dhanu: { ta: "தனுசு", en: "Sagittarius", symbol: "♐" },
    Makara: { ta: "மகரம்", en: "Capricorn", symbol: "♑" },
    Kumbha: { ta: "கும்பம்", en: "Aquarius", symbol: "♒" },
    Meena: { ta: "மீனம்", en: "Pisces", symbol: "♓" },

    // Additional variants that might appear in data
    Vrisha: { ta: "ரிஷபம்", en: "Taurus", symbol: "♉" },
    Karkataka: { ta: "கடகம்", en: "Cancer", symbol: "♋" },
    Vrischika: { ta: "விருச்சிகம்", en: "Scorpio", symbol: "♏" }
  },
  ui: {
    timeToNext: { ta: "அடுத்த ராசிக்கு", en: "Time to next" },
    days: { ta: "நாட்கள்", en: "days" },
    hours: { ta: "மணி", en: "hours" },
    minutes: { ta: "நிமிடங்கள்", en: "minutes" },
    language: { ta: "மொழி", en: "Language" }
  }
};

export const planetProperties = {
  Sun: { 
    color: "text-vedic-gold", 
    bgColor: "bg-vedic-gold/20", 
    borderColor: "border-vedic-gold",
    nature: "benefic",
    icon: "☉"
  },
  Moon: { 
    color: "text-vedic-silver", 
    bgColor: "bg-vedic-silver/20", 
    borderColor: "border-vedic-silver",
    nature: "benefic",
    icon: "☽"
  },
  Mars: { 
    color: "text-vedic-red", 
    bgColor: "bg-vedic-red/20", 
    borderColor: "border-vedic-red",
    nature: "malefic",
    icon: "♂"
  },
  Mercury: { 
    color: "text-vedic-green", 
    bgColor: "bg-vedic-green/20", 
    borderColor: "border-vedic-green",
    nature: "neutral",
    icon: "☿"
  },
  Jupiter: { 
    color: "text-vedic-gold", 
    bgColor: "bg-vedic-gold/20", 
    borderColor: "border-vedic-gold",
    nature: "benefic",
    icon: "♃"
  },
  Venus: { 
    color: "text-vedic-orange", 
    bgColor: "bg-vedic-orange/20", 
    borderColor: "border-vedic-orange",
    nature: "benefic",
    icon: "♀"
  },
  Saturn: { 
    color: "text-vedic-blue", 
    bgColor: "bg-vedic-blue/20", 
    borderColor: "border-vedic-blue",
    nature: "malefic",
    icon: "♄"
  },
  Rahu: { 
    color: "text-vedic-purple", 
    bgColor: "bg-vedic-purple/20", 
    borderColor: "border-vedic-purple",
    nature: "malefic",
    icon: "☊"
  },
  Ketu: { 
    color: "text-vedic-copper", 
    bgColor: "bg-vedic-copper/20", 
    borderColor: "border-vedic-copper",
    nature: "malefic",
    icon: "☋"
  }
};
