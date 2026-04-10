import { useState } from "react";
import { ListMusic, Plus, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import SongRow from "@/components/SongRow";
import { generatePlaylist } from "@/lib/recommendation";

interface Playlist {
  name: string;
  songs: import("@/data/songs").Song[];
}

export default function PlaylistsPage() {
  const [activity, setActivity] = useState("");
  const [playlists, setPlaylists] = useState<Playlist[]>([]);

  const handleGenerate = () => {
    if (!activity.trim()) return;
    const playlist = generatePlaylist(activity.trim());
    setPlaylists((prev) => [playlist, ...prev]);
    setActivity("");
  };

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <ListMusic className="w-8 h-8 text-primary" /> Quick Playlists
        </h1>
        <p className="text-sm text-muted-foreground">
          Type an activity or mood and build a small mix from the sample library.
        </p>
      </div>

      <div className="bg-card/90 rounded-[24px] p-6 border border-border shadow-[0_18px_45px_rgba(3,8,20,0.24)]">
        <p className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" /> Build from a prompt
        </p>
        <div className="flex gap-2 max-w-lg">
          <Input
            placeholder='Describe a mood or activity, like "morning study session"'
            value={activity}
            onChange={(event) => setActivity(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && handleGenerate()}
            className="bg-secondary/80 border-none"
          />
          <Button onClick={handleGenerate} className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-1" /> Generate
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {["Gym workout", "Study session", "Road trip", "Rainy day", "Party night"].map((quickPick) => (
            <button
              key={quickPick}
              onClick={() => {
                setActivity(quickPick);
              }}
              className="px-3 py-1.5 rounded-full text-xs bg-secondary text-foreground hover:bg-accent transition-colors"
            >
              {quickPick}
            </button>
          ))}
        </div>
      </div>

      {playlists.length === 0 && (
        <div className="text-center py-16">
          <ListMusic className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Create your first playlist from the prompt box above.</p>
        </div>
      )}

      {playlists.map((playlist, playlistIndex) => (
        <section key={playlistIndex} className="bg-card/90 rounded-[24px] p-6 border border-border">
          <h2 className="text-lg font-bold text-foreground mb-4">{playlist.name}</h2>
          <div className="grid grid-cols-[16px_4fr_3fr_1fr_40px] gap-4 px-4 py-2 text-xs font-semibold text-muted-foreground uppercase border-b border-border mb-2">
            <span>#</span>
            <span>Title</span>
            <span>Album</span>
            <span>Time</span>
            <span></span>
          </div>
          {playlist.songs.map((song, index) => (
            <SongRow key={song.id} song={song} index={index} />
          ))}
        </section>
      ))}
    </div>
  );
}
