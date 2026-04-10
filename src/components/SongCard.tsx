import { Play, Heart } from "lucide-react";
import { Song } from "@/data/songs";
import { usePlayer } from "@/context/PlayerContext";

interface SongCardProps {
  song: Song;
  size?: "sm" | "md";
}

export default function SongCard({ song, size = "md" }: SongCardProps) {
  const { playSong, toggleLike, likedSongIds, currentSong } = usePlayer();
  const isLiked = likedSongIds.includes(song.id);
  const isActive = currentSong?.id === song.id;

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-card/90 p-3 shadow-[0_18px_45px_rgba(3,8,20,0.24)] transition-all duration-200 cursor-pointer hover:-translate-y-1 hover:border-primary/25 hover:bg-surface-hover ${
        isActive ? "border-primary/30 ring-1 ring-primary/70" : ""
      }`}
      onClick={() => playSong(song)}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-transparent opacity-80" />
      <div className="relative mb-3">
        <img
          src={song.coverUrl}
          alt={song.title}
          className={`w-full aspect-square object-cover shadow-lg ${size === "sm" ? "rounded-lg" : "rounded-xl"}`}
        />
        <button
          className="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 shadow-xl hover:scale-105"
          onClick={(event) => {
            event.stopPropagation();
            playSong(song);
          }}
        >
          <Play className="w-5 h-5 text-primary-foreground ml-0.5" />
        </button>
      </div>

      <div className="relative space-y-2">
        <div>
          <p className="text-sm font-semibold text-foreground truncate">{song.title}</p>
          <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
        </div>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          <span>{song.genre}</span>
          <span>{song.mood}</span>
        </div>
      </div>

      <div className="relative mt-2 flex items-center justify-end">
        <button
          onClick={(event) => {
            event.stopPropagation();
            toggleLike(song.id);
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-primary text-primary" : "text-muted-foreground"}`} />
        </button>
      </div>
    </div>
  );
}
