import { useMemo } from "react";
import SongCard from "@/components/SongCard";
import { usePlayer } from "@/context/PlayerContext";
import { getHybridRecommendations, getRecommendationsByMood } from "@/lib/recommendation";
import { songs } from "@/data/songs";

export default function HomePage() {
  const { currentSong, likedSongIds } = usePlayer();

  const forYou = useMemo(
    () => getHybridRecommendations(currentSong?.id || null, likedSongIds, 6),
    [currentSong?.id, likedSongIds]
  );

  const recentlyPlayed = songs.slice(0, 6);
  const trendingNow = songs.slice(6, 12);

  const moodSections = useMemo(
    () => [
      { mood: "chill", label: "Slow Tempo Picks", songs: getRecommendationsByMood("chill", 6) },
      { mood: "energetic", label: "High Energy Rotation", songs: getRecommendationsByMood("energetic", 6) },
    ],
    []
  );

  return (
    <div className="space-y-8 animate-slide-up">
      <section className="rounded-[28px] border border-white/10 bg-gradient-to-br from-white/6 via-white/[0.03] to-transparent px-6 py-7 shadow-[0_24px_80px_rgba(3,8,20,0.35)] sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary/80">Harmony Home</p>
        <div className="mt-3 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              A calmer way to explore your next track.
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              Start with familiar songs, then branch into mood-based mixes, favorites, and quick recommendations from
              the same library.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-left">
            <Stat label="Tracks" value={String(songs.length)} />
            <Stat label="Liked" value={String(likedSongIds.length)} />
            <Stat label="Now playing" value={currentSong ? "1" : "0"} />
          </div>
        </div>
      </section>

      <div>
        <h2 className="text-2xl font-bold text-foreground mb-1">Start with these</h2>
        <p className="text-muted-foreground text-sm">A few easy entry points based on what you have played and saved.</p>
      </div>

      <Section title="Picked for you" subtitle="Based on your current track and saved songs">
        {forYou.map((song) => (
          <SongCard key={song.id} song={song} />
        ))}
      </Section>

      <Section title="Recently played" subtitle="Quick way back into the queue">
        {recentlyPlayed.map((song) => (
          <SongCard key={song.id} song={song} />
        ))}
      </Section>

      <Section title="Current favorites" subtitle="A brighter batch from the library">
        {trendingNow.map((song) => (
          <SongCard key={song.id} song={song} />
        ))}
      </Section>

      {moodSections.map((section) => (
        <Section key={section.mood} title={section.label}>
          {section.songs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </Section>
      ))}
    </div>
  );
}

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <div className="mb-4">
        <h2 className="text-xl font-bold tracking-tight text-foreground">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">{children}</div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-[88px] rounded-2xl border border-white/10 bg-black/10 px-4 py-3 backdrop-blur-sm">
      <p className="text-lg font-extrabold text-foreground">{value}</p>
      <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
    </div>
  );
}
