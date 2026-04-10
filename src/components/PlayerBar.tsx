import { Heart, Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Loader2 } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { Slider } from "@/components/ui/slider";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function PlayerBar() {
  const { currentSong, isPlaying, isLoading, progress, volume, likedSongIds, duration, togglePlay, toggleLike, setVolume, seekTo, playNext, playPrev } = usePlayer();

  if (!currentSong) return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-player-bg/95 backdrop-blur-xl border-t border-border flex items-center justify-center">
      <p className="text-muted-foreground text-sm">Pick a track to start listening.</p>
    </div>
  );

  const isLiked = likedSongIds.includes(currentSong.id);
  const trackDuration = duration || currentSong.duration;
  const elapsed = progress * trackDuration;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-player-bg/95 backdrop-blur-xl border-t border-border flex items-center px-4 z-50">
      {/* Song info */}
      <div className="flex items-center gap-3 w-1/4 min-w-0">
        <img src={currentSong.coverUrl} alt={currentSong.title} className="w-14 h-14 rounded-xl object-cover shadow-md" />
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground truncate">{currentSong.title}</p>
          <p className="text-xs text-muted-foreground truncate">{currentSong.artist} • {currentSong.album}</p>
        </div>
        <button onClick={() => toggleLike(currentSong.id)} className="ml-2 flex-shrink-0">
          <Heart className={`w-4 h-4 transition-colors ${isLiked ? "fill-primary text-primary" : "text-muted-foreground hover:text-foreground"}`} />
        </button>
      </div>

      {/* Controls */}
      <div className="flex-1 flex flex-col items-center gap-1 max-w-xl">
        <div className="flex items-center gap-4">
          <button onClick={playPrev} className="text-muted-foreground hover:text-foreground transition-colors">
            <SkipBack className="w-4 h-4" />
          </button>
          <button onClick={togglePlay} className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center hover:scale-105 transition-transform" disabled={isLoading}>
            {isLoading ? <Loader2 className="w-4 h-4 text-background animate-spin" /> : isPlaying ? <Pause className="w-4 h-4 text-background" /> : <Play className="w-4 h-4 text-background ml-0.5" />}
          </button>
          <button onClick={playNext} className="text-muted-foreground hover:text-foreground transition-colors">
            <SkipForward className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-muted-foreground w-10 text-right">{formatTime(elapsed)}</span>
          <Slider
            value={[progress * 100]}
            max={100}
            step={0.1}
            onValueChange={([v]) => seekTo(v / 100)}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground w-10">{formatTime(trackDuration)}</span>
        </div>
      </div>

      {/* Volume */}
      <div className="w-1/4 hidden md:flex items-center justify-end gap-2">
        <button onClick={() => setVolume(volume === 0 ? 0.7 : 0)} className="text-muted-foreground hover:text-foreground">
          {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
        <Slider
          value={[volume * 100]}
          max={100}
          step={1}
          onValueChange={([v]) => setVolume(v / 100)}
          className="w-24"
        />
      </div>
    </div>
  );
}
