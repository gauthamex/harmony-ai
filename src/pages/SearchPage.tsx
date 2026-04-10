import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { searchSongs } from "@/lib/recommendation";
import { genres, moods } from "@/data/songs";
import SongRow from "@/components/SongRow";
import { Badge } from "@/components/ui/badge";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [genreFilter, setGenreFilter] = useState<string | undefined>();
  const [moodFilter, setMoodFilter] = useState<string | undefined>();

  const results = searchSongs(query, genreFilter, moodFilter);

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary/80">Search Library</p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Find a song, artist, or mood.</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Filter the sample catalog by keyword, genre, or mood to quickly test the recommendation flow.
        </p>
      </div>

      <div className="relative max-w-md">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search songs, artists, or albums"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="pl-10 bg-secondary/80 border-none"
        />
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Genre</p>
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={!genreFilter ? "default" : "secondary"}
              className="cursor-pointer"
              onClick={() => setGenreFilter(undefined)}
            >
              All
            </Badge>
            {genres.map((genre) => (
              <Badge
                key={genre}
                variant={genreFilter === genre ? "default" : "secondary"}
                className="cursor-pointer"
                onClick={() => setGenreFilter(genreFilter === genre ? undefined : genre)}
              >
                {genre}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Mood</p>
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={!moodFilter ? "default" : "secondary"}
              className="cursor-pointer"
              onClick={() => setMoodFilter(undefined)}
            >
              All
            </Badge>
            {moods.map((mood) => (
              <Badge
                key={mood}
                variant={moodFilter === mood ? "default" : "secondary"}
                className="cursor-pointer capitalize"
                onClick={() => setMoodFilter(moodFilter === mood ? undefined : mood)}
              >
                {mood}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="grid grid-cols-[16px_4fr_3fr_1fr_40px] gap-4 px-4 py-2 text-xs font-semibold text-muted-foreground uppercase border-b border-border mb-2">
          <span>#</span>
          <span>Title</span>
          <span>Album</span>
          <span>Duration</span>
          <span></span>
        </div>
        {results.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No matches yet. Try a broader search or clear one of the filters.
          </p>
        ) : (
          results.map((song, index) => <SongRow key={song.id} song={song} index={index} />)
        )}
      </div>
    </div>
  );
}
