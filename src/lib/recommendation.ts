import { Song, songs } from "@/data/songs";

function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let magA = 0;
  let magB = 0;

  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }

  const mag = Math.sqrt(magA) * Math.sqrt(magB);
  return mag === 0 ? 0 : dot / mag;
}

function featureVector(song: Song): number[] {
  return [
    song.tempo / 200,
    song.energy,
    song.danceability,
    song.valence,
    song.acousticness,
  ];
}

export function getContentBasedRecommendations(songId: string, count = 6): Song[] {
  const target = songs.find((song) => song.id === songId);
  if (!target) return songs.slice(0, count);

  const targetVec = featureVector(target);
  const scored = songs
    .filter((song) => song.id !== songId)
    .map((song) => ({ song, score: cosineSimilarity(targetVec, featureVector(song)) }))
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, count).map((entry) => entry.song);
}

export function getCollaborativeRecommendations(likedIds: string[], count = 6): Song[] {
  if (likedIds.length === 0) return songs.slice(0, count);

  const liked = songs.filter((song) => likedIds.includes(song.id));
  const avgVec = [0, 0, 0, 0, 0];

  liked.forEach((song) => {
    const vector = featureVector(song);
    vector.forEach((value, index) => {
      avgVec[index] += value;
    });
  });

  avgVec.forEach((_, index) => {
    avgVec[index] /= liked.length;
  });

  const scored = songs
    .filter((song) => !likedIds.includes(song.id))
    .map((song) => ({ song, score: cosineSimilarity(avgVec, featureVector(song)) }))
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, count).map((entry) => entry.song);
}

export function getHybridRecommendations(currentSongId: string | null, likedIds: string[], count = 6): Song[] {
  if (!currentSongId && likedIds.length === 0) return songs.slice(0, count);

  const contentRecs = currentSongId ? getContentBasedRecommendations(currentSongId, count * 2) : [];
  const collabRecs = getCollaborativeRecommendations(likedIds, count * 2);

  const scoreMap = new Map<string, number>();
  contentRecs.forEach((song, index) => {
    scoreMap.set(song.id, (scoreMap.get(song.id) || 0) + (contentRecs.length - index) * 0.4);
  });
  collabRecs.forEach((song, index) => {
    scoreMap.set(song.id, (scoreMap.get(song.id) || 0) + (collabRecs.length - index) * 0.6);
  });

  const allIds = [...new Set([...contentRecs.map((song) => song.id), ...collabRecs.map((song) => song.id)])];
  const sorted = allIds
    .filter((id) => id !== currentSongId && !likedIds.includes(id))
    .sort((a, b) => (scoreMap.get(b) || 0) - (scoreMap.get(a) || 0));

  return sorted
    .slice(0, count)
    .map((id) => songs.find((song) => song.id === id)!)
    .filter(Boolean);
}

const moodKeywords: Record<string, string[]> = {
  sad: ["sad", "cry", "heartbreak", "melancholy", "blue", "lonely", "depressed", "tears", "pain"],
  happy: ["happy", "joy", "fun", "party", "celebrate", "excited", "good vibes", "upbeat"],
  energetic: ["workout", "gym", "run", "exercise", "pump", "energy", "hype", "intense", "power"],
  chill: ["chill", "relax", "calm", "study", "focus", "sleep", "peaceful", "ambient", "zen", "yoga", "meditate"],
  dreamy: ["dream", "night", "stars", "space", "float", "ethereal"],
  romantic: ["love", "romance", "romantic", "date", "kiss", "heart"],
  angry: ["angry", "rage", "mad", "aggressive", "fight"],
};

export function detectMood(input: string): string | null {
  const lower = input.toLowerCase();
  let bestMood: string | null = null;
  let bestCount = 0;

  for (const [mood, keywords] of Object.entries(moodKeywords)) {
    const count = keywords.filter((keyword) => lower.includes(keyword)).length;
    if (count > bestCount) {
      bestCount = count;
      bestMood = mood;
    }
  }

  return bestMood;
}

export function getRecommendationsByMood(mood: string, count = 8): Song[] {
  const matching = songs.filter((song) => song.mood === mood);
  if (matching.length >= count) return matching.slice(0, count);

  const avgEnergy = matching.reduce((sum, song) => sum + song.energy, 0) / (matching.length || 1);
  const remaining = songs
    .filter((song) => song.mood !== mood)
    .sort((a, b) => Math.abs(a.energy - avgEnergy) - Math.abs(b.energy - avgEnergy));

  return [...matching, ...remaining].slice(0, count);
}

export function generatePlaylist(activity: string, count = 10): { name: string; songs: Song[] } {
  const mood = detectMood(activity);
  const playlistNames: Record<string, string> = {
    sad: "Rainy Day Feels",
    happy: "Good Vibes Only",
    energetic: "Beast Mode",
    chill: "Lo-Fi & Chill",
    dreamy: "Late Night Dreams",
    romantic: "Love Songs",
    angry: "Release the Rage",
  };

  if (mood) {
    return {
      name: playlistNames[mood] || `${mood} Mix`,
      songs: getRecommendationsByMood(mood, count),
    };
  }

  return { name: "Discover Mix", songs: songs.slice(0, count) };
}

export function searchSongs(query: string, genreFilter?: string, moodFilter?: string): Song[] {
  let results = songs;

  if (query) {
    const lower = query.toLowerCase();
    results = results.filter(
      (song) =>
        song.title.toLowerCase().includes(lower) ||
        song.artist.toLowerCase().includes(lower) ||
        song.album.toLowerCase().includes(lower)
    );
  }

  if (genreFilter) results = results.filter((song) => song.genre === genreFilter);
  if (moodFilter) results = results.filter((song) => song.mood === moodFilter);

  return results;
}
