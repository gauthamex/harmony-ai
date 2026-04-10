import { Play, Heart } from "lucide-react";
import { Song } from "@/data/songs";
import { usePlayer } from "@/context/PlayerContext";

interface SongRowProps {
  song: Song;
  index: number;
}

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function SongRow({ song, index }: SongRowProps) {
  const { playSong, toggleLike, likedSongIds, currentSong } = usePlayer();
  const isLiked = likedSongIds.includes(song.id);
  const isActive = currentSong?.id === song.id;

  return (
    <div
      className={`group grid grid-cols-[16px_4fr_3fr_1fr_40px] gap-4 items-center px-4 py-3 rounded-xl hover:bg-surface-hover transition-colors cursor-pointer ${isActive ? "bg-primary/5 text-primary" : ""}`}
      onClick={() => playSong(song)}
    >
      <span className="text-sm text-muted-foreground group-hover:hidden text-center">{index + 1}</span>
      <Play className="w-4 h-4 hidden group-hover:block text-foreground mx-auto" />

      <div className="flex items-center gap-3 min-w-0">
        <img src={song.coverUrl} alt={song.title} className="w-10 h-10 rounded-lg object-cover" />
        <div className="min-w-0">
          <p className={`text-sm font-medium truncate ${isActive ? "text-primary" : "text-foreground"}`}>{song.title}</p>
          <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
        </div>
      </div>

      <span className="text-sm text-muted-foreground truncate">{song.album}</span>

      <span className="text-sm text-muted-foreground">{formatDuration(song.duration)}</span>

      <button onClick={(e) => { e.stopPropagation(); toggleLike(song.id); }} className="flex-shrink-0">
        <Heart className={`w-4 h-4 ${isLiked ? "fill-primary text-primary" : "text-muted-foreground opacity-0 group-hover:opacity-100"} transition-all`} />
      </button>
    </div>
  );
}
