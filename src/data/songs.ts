export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  mood: string;
  tempo: number; // BPM
  energy: number; // 0-1
  danceability: number; // 0-1
  valence: number; // 0-1 (happiness)
  acousticness: number; // 0-1
  duration: number; // seconds
  coverUrl: string;
  liked?: boolean;
}

const covers = [
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1571974599782-87624638275e?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=300&h=300&fit=crop",
];

export const songs: Song[] = [
  { id: "1", title: "Midnight Dreams", artist: "Luna Wave", album: "Nocturne", genre: "Pop", mood: "dreamy", tempo: 110, energy: 0.5, danceability: 0.6, valence: 0.6, acousticness: 0.3, duration: 234, coverUrl: covers[0] },
  { id: "2", title: "Electric Storm", artist: "Volt", album: "Charged", genre: "Electronic", mood: "energetic", tempo: 140, energy: 0.9, danceability: 0.85, valence: 0.7, acousticness: 0.05, duration: 198, coverUrl: covers[1] },
  { id: "3", title: "Rainy Window", artist: "Mellow Pine", album: "Stillness", genre: "Indie", mood: "sad", tempo: 75, energy: 0.2, danceability: 0.2, valence: 0.15, acousticness: 0.85, duration: 267, coverUrl: covers[2] },
  { id: "4", title: "Sunrise Run", artist: "Pulse", album: "Endorphins", genre: "EDM", mood: "energetic", tempo: 150, energy: 0.95, danceability: 0.9, valence: 0.8, acousticness: 0.02, duration: 210, coverUrl: covers[3] },
  { id: "5", title: "Coffee Shop Jazz", artist: "Bean & Keys", album: "Morning Brew", genre: "Jazz", mood: "chill", tempo: 90, energy: 0.3, danceability: 0.4, valence: 0.55, acousticness: 0.9, duration: 312, coverUrl: covers[4] },
  { id: "6", title: "Lost in Thought", artist: "Mellow Pine", album: "Stillness", genre: "Indie", mood: "sad", tempo: 80, energy: 0.25, danceability: 0.15, valence: 0.1, acousticness: 0.8, duration: 245, coverUrl: covers[5] },
  { id: "7", title: "Neon Nights", artist: "Synthex", album: "Retro Future", genre: "Synthwave", mood: "energetic", tempo: 128, energy: 0.8, danceability: 0.75, valence: 0.65, acousticness: 0.1, duration: 225, coverUrl: covers[6] },
  { id: "8", title: "Ocean Waves", artist: "Calm Collective", album: "Serenity", genre: "Ambient", mood: "chill", tempo: 60, energy: 0.1, danceability: 0.1, valence: 0.4, acousticness: 0.95, duration: 420, coverUrl: covers[7] },
  { id: "9", title: "Party Anthem", artist: "DJ Blaze", album: "Club Hits", genre: "EDM", mood: "happy", tempo: 135, energy: 0.92, danceability: 0.95, valence: 0.9, acousticness: 0.03, duration: 195, coverUrl: covers[0] },
  { id: "10", title: "Heartbreak Hotel", artist: "Velvet Voice", album: "Blue Notes", genre: "R&B", mood: "sad", tempo: 70, energy: 0.3, danceability: 0.35, valence: 0.1, acousticness: 0.6, duration: 278, coverUrl: covers[1] },
  { id: "11", title: "Golden Hour", artist: "Sunset Duo", album: "Warm Glow", genre: "Pop", mood: "happy", tempo: 115, energy: 0.6, danceability: 0.7, valence: 0.85, acousticness: 0.35, duration: 203, coverUrl: covers[2] },
  { id: "12", title: "Thunder Road", artist: "Steel Wheels", album: "Highway", genre: "Rock", mood: "energetic", tempo: 130, energy: 0.85, danceability: 0.6, valence: 0.7, acousticness: 0.15, duration: 256, coverUrl: covers[3] },
  { id: "13", title: "Autumn Leaves", artist: "Piano Dreams", album: "Seasons", genre: "Classical", mood: "sad", tempo: 65, energy: 0.15, danceability: 0.1, valence: 0.2, acousticness: 0.98, duration: 345, coverUrl: covers[4] },
  { id: "14", title: "Groove Machine", artist: "Funk Factory", album: "Get Down", genre: "Funk", mood: "happy", tempo: 118, energy: 0.75, danceability: 0.88, valence: 0.82, acousticness: 0.2, duration: 230, coverUrl: covers[5] },
  { id: "15", title: "Starlight", artist: "Cosmic", album: "Galaxy", genre: "Electronic", mood: "dreamy", tempo: 100, energy: 0.45, danceability: 0.5, valence: 0.5, acousticness: 0.15, duration: 285, coverUrl: covers[6] },
  { id: "16", title: "Morning Yoga", artist: "Zen Garden", album: "Balance", genre: "Ambient", mood: "chill", tempo: 55, energy: 0.08, danceability: 0.05, valence: 0.45, acousticness: 0.97, duration: 390, coverUrl: covers[7] },
  { id: "17", title: "Downtown Funk", artist: "Brass Avenue", album: "City Lights", genre: "Funk", mood: "happy", tempo: 122, energy: 0.8, danceability: 0.9, valence: 0.88, acousticness: 0.25, duration: 218, coverUrl: covers[0] },
  { id: "18", title: "Whispered Secrets", artist: "Luna Wave", album: "Nocturne", genre: "Pop", mood: "dreamy", tempo: 95, energy: 0.35, danceability: 0.45, valence: 0.45, acousticness: 0.5, duration: 260, coverUrl: covers[1] },
  { id: "19", title: "Power Surge", artist: "Volt", album: "Charged", genre: "Electronic", mood: "energetic", tempo: 145, energy: 0.93, danceability: 0.82, valence: 0.72, acousticness: 0.04, duration: 187, coverUrl: covers[2] },
  { id: "20", title: "Candlelight", artist: "Velvet Voice", album: "Blue Notes", genre: "R&B", mood: "romantic", tempo: 85, energy: 0.35, danceability: 0.4, valence: 0.55, acousticness: 0.65, duration: 295, coverUrl: covers[3] },
  { id: "21", title: "Focus Flow", artist: "Brain Beats", album: "Deep Work", genre: "Lo-Fi", mood: "chill", tempo: 80, energy: 0.25, danceability: 0.3, valence: 0.4, acousticness: 0.5, duration: 240, coverUrl: covers[4] },
  { id: "22", title: "Summer Drive", artist: "Beach Boys Tribute", album: "Coast", genre: "Pop", mood: "happy", tempo: 120, energy: 0.7, danceability: 0.75, valence: 0.9, acousticness: 0.3, duration: 210, coverUrl: covers[5] },
  { id: "23", title: "Rage Mode", artist: "Steel Wheels", album: "Highway", genre: "Rock", mood: "angry", tempo: 160, energy: 0.98, danceability: 0.5, valence: 0.3, acousticness: 0.05, duration: 178, coverUrl: covers[6] },
  { id: "24", title: "Lullaby", artist: "Piano Dreams", album: "Seasons", genre: "Classical", mood: "chill", tempo: 50, energy: 0.05, danceability: 0.05, valence: 0.35, acousticness: 0.99, duration: 400, coverUrl: covers[7] },
];

export const genres = [...new Set(songs.map(s => s.genre))];
export const moods = [...new Set(songs.map(s => s.mood))];
export const artists = [...new Set(songs.map(s => s.artist))];
