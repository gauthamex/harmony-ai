import { Heart } from "lucide-react";
import { songs } from "@/data/songs";
import { usePlayer } from "@/context/PlayerContext";
import SongRow from "@/components/SongRow";

export default function LikedPage() {
  const { likedSongIds } = usePlayer();
  const liked = songs.filter((song) => likedSongIds.includes(song.id));

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="bg-gradient-to-br from-primary/25 to-transparent rounded-[28px] border border-primary/10 p-8">
        <Heart className="w-12 h-12 text-primary mb-3" />
        <h1 className="text-3xl font-bold text-foreground">Liked Songs</h1>
        <p className="text-muted-foreground text-sm mt-1">{liked.length} saved in this browser</p>
      </div>

      {liked.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Songs you like will appear here.</p>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-[16px_4fr_3fr_1fr_40px] gap-4 px-4 py-2 text-xs font-semibold text-muted-foreground uppercase border-b border-border mb-2">
            <span>#</span>
            <span>Title</span>
            <span>Album</span>
            <span>Time</span>
            <span></span>
          </div>
          {liked.map((song, index) => (
            <SongRow key={song.id} song={song} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
