// ===== DATA: pas hier stops, uren en foto-licht aan =====
// l (licht): morning | day | dusk | night | indoor
// In december: zonsopgang ±08:30, zonsondergang ±17:00 (Parijs)
const P = (f, l) => ({ f, l });

const STOPS = [
  { id: "montmartre", t: "08:30", m: 510, n: "Montmartre", l: "morning",
    d: "Koffie met croissant, koekjes of gebak en rustig wandelen door de straatjes.",
    c: [48.8867, 2.3431],
    photos: [P("montmartre-1", "day"), P("montmartre-2", "day"), P("montmartre-3", "day"), P("montmartre-i-love-you", "day")],
    go: "🚇 ±25–30 min: metro lijn 12 (Abbesses) → Concorde, dan lijn 1 → Palais Royal–Musée du Louvre" },
  { id: "louvre", t: "10:30", m: 630, n: "Louvre", l: "day",
    d: "Museumbezoek langs kunst en geschiedenis op een rustig tijdslot.",
    c: [48.8606, 2.3376],
    photos: [P("louvre-1", "day"), P("louvre-2", "day"), P("louvre-3", "dusk"), P("louvre-4", "night")],
    go: "🚶 ±10 min te voet via de Carrousel-tuin naar de Tuilerieën" },
  { id: "tuilerieen", t: "13:30", m: 810, n: "Tuilerieën", l: "day",
    d: "Kerstmarkt met kraampjes, attracties en iets warms te drinken.",
    c: [48.8634, 2.3275],
    photos: [P("tuilerieen-1", "day"), P("tuilerieen-2", "dusk"), P("tuilerieen-3", "day")],
    go: "🚇 ±20 min: lijn 12 Concorde → Madeleine, dan ±10 min wandelen (of ±25 min te voet)" },
  { id: "galeries", t: "16:00", m: 960, n: "Galeries Lafayette Haussmann", l: "dusk",
    d: "Kerstetalages bekijken en feestelijk shoppen rond schemer.",
    c: [48.8738, 2.3320],
    photos: [P("galeries-lafayette-1", "indoor"), P("galeries-lafayette-2", "indoor"), P("galeries-lafayette-3", "indoor"), P("galeries-lafayette-4", "dusk")],
    go: "🚇 ±15 min: lijn 9 Havre-Caumartin → Franklin D. Roosevelt" },
  { id: "champs", t: "18:30", m: 1110, n: "Avenue des Champs-Élysées", l: "night",
    d: "Avondwandeling onder de verlichte bomen.",
    c: [48.8698, 2.3076],
    photos: [P("champs-elysees-1", "dusk"), P("champs-elysees-2", "day")],
    go: "🚇 ±20 min: lijn 6 vanaf Charles de Gaulle–Étoile → Bir-Hakeim of Trocadéro" },
  { id: "eiffel", t: "21:30", m: 1290, n: "Eiffeltoren", l: "night",
    d: "De verlichte toren bekijken en foto's maken aan het einde van de dag.",
    c: [48.8584, 2.2945],
    photos: [P("eiffeltoren-1", "night"), P("eiffeltoren-2", "night")] }
];

// Souvenirwinkels (positie bij benadering)
const SHOPS = [
  { n: "World Souvenirs (3 Rue de l'Échelle)", c: [48.8636, 2.3341], photos: [P("souvenirs-world", "day")] },
  { n: "Souvenirs Center (214 Rue de Rivoli)", c: [48.8641, 2.3290], photos: [P("souvenirs-center", "indoor")] },
  { n: "Librairie-Boutique du Musée du Louvre", c: [48.8611, 2.3358], photos: [P("louvre-boutique-1", "indoor"), P("louvre-boutique-2", "indoor")] }
];
