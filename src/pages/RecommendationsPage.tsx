import { useState, useMemo } from "react";
import { Sparkles, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import SongCard from "@/components/SongCard";
import { usePlayer } from "@/context/PlayerContext";
import {
  getHybridRecommendations,
  getContentBasedRecommendations,
  detectMood,
  getRecommendationsByMood,
} from "@/lib/recommendation";

export default function RecommendationsPage() {
  const { currentSong, likedSongIds } = usePlayer();
  const [prompt, setPrompt] = useState("");
  const [activePrompt, setActivePrompt] = useState<string | null>(null);

  const hybridRecs = useMemo(
    () => getHybridRecommendations(currentSong?.id || null, likedSongIds, 8),
    [currentSong?.id, likedSongIds]
  );

  const promptRecs = useMemo(() => {
    if (!activePrompt) return null;
    const mood = detectMood(activePrompt);
    if (mood) return { label: `Songs for "${activePrompt}"`, songs: getRecommendationsByMood(mood, 8) };
    return null;
  }, [activePrompt]);

  const handleSubmit = () => {
    if (prompt.trim()) {
      setActivePrompt(prompt.trim());
      setPrompt("");
    }
  };

  const quickPrompts = [
    "Play sad songs",
    "Workout music",
    "Chill study beats",
    "Happy vibes",
    "Late night dreams",
    "Romantic evening",
  ];

  return (
    <div className="space-y-8 animate-slide-up">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-primary" /> Recommendation Studio
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Start with a prompt, then compare it with your personalized mix.
        </p>
      </div>

      <div className="bg-card/90 rounded-[24px] p-6 border border-border shadow-[0_18px_45px_rgba(3,8,20,0.24)]">
        <p className="text-sm font-medium text-foreground mb-3">What do you want to listen to?</p>
        <div className="flex gap-2 max-w-lg">
          <Input
            placeholder='Try "late night drive" or "study music"'
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && handleSubmit()}
            className="bg-secondary/80 border-none"
          />
          <Button onClick={handleSubmit} size="icon" className="bg-primary hover:bg-primary/90">
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {quickPrompts.map((quickPrompt) => (
            <button
              key={quickPrompt}
              onClick={() => {
                setActivePrompt(quickPrompt);
              }}
              className="px-3 py-1.5 rounded-full text-xs bg-secondary text-foreground hover:bg-accent transition-colors"
            >
              {quickPrompt}
            </button>
          ))}
        </div>
      </div>

      {promptRecs && (
        <section>
          <h2 className="text-xl font-bold text-foreground mb-4">{promptRecs.label}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {promptRecs.songs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-xl font-bold text-foreground mb-1">Personalized for you</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Based on your saved songs and the track you most recently opened.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {hybridRecs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>

      {currentSong && (
        <section>
          <h2 className="text-xl font-bold text-foreground mb-1">Similar to "{currentSong.title}"</h2>
          <p className="text-sm text-muted-foreground mb-4">A nearby cluster of songs with similar pacing and tone.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {getContentBasedRecommendations(currentSong.id, 8).map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
