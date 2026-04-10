import React, { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from "react";
import { Song, songs } from "@/data/songs";
import { getAudioUrl, getGeneratedTrackDuration } from "@/data/audioUrls";
import { toast } from "sonner";

interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  progress: number;
  volume: number;
  likedSongIds: string[];
  queue: Song[];
  isLoading: boolean;
  duration: number;
}

interface PlayerContextType extends PlayerState {
  playSong: (song: Song) => void;
  togglePlay: () => void;
  toggleLike: (songId: string) => void;
  setVolume: (v: number) => void;
  seekTo: (fraction: number) => void;
  playNext: () => void;
  playPrev: () => void;
  addToQueue: (song: Song) => void;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlayerState>({
    currentSong: null,
    isPlaying: false,
    progress: 0,
    volume: 0.7,
    likedSongIds: JSON.parse(localStorage.getItem("likedSongs") || "[]"),
    queue: [],
    isLoading: false,
    duration: 0,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = "auto";
    }
    return audioRef.current;
  }, []);

  const playSong = useCallback((song: Song) => {
    const audio = getAudio();
    const url = getAudioUrl(song);

    audio.pause();
    audio.src = url;
    audio.currentTime = 0;
    audio.volume = state.volume;

    setState(s => ({
      ...s,
      currentSong: song,
      isPlaying: false,
      isLoading: true,
      progress: 0,
      duration: getGeneratedTrackDuration(),
    }));

    const playPromise = audio.play();
    if (playPromise) {
      playPromise
        .then(() => {
          setState(s => ({
            ...s,
            isPlaying: true,
            isLoading: false,
            duration: audio.duration || getGeneratedTrackDuration(),
          }));
        })
        .catch(() => {
          toast.error("Playback failed. Click the track again to allow audio.");
          setState(s => ({ ...s, isPlaying: false, isLoading: false }));
        });
    }
  }, [getAudio, state.volume]);

  const playNextSong = useCallback(() => {
    setState(s => {
      if (s.queue.length > 0) {
        const nextSong = s.queue[0];
        setTimeout(() => playSong(nextSong), 0);
        return { ...s, queue: s.queue.slice(1) };
      }

      const currentIndex = songs.findIndex(song => song.id === s.currentSong?.id);
      const nextSong = songs[(currentIndex + 1 + songs.length) % songs.length];
      setTimeout(() => playSong(nextSong), 0);
      return s;
    });
  }, [playSong]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.src) return;

    if (audio.paused) {
      audio.play()
        .then(() => setState(s => ({ ...s, isPlaying: true })))
        .catch(() => toast.error("Playback failed. Click the track card first."));
      return;
    }

    audio.pause();
    setState(s => ({ ...s, isPlaying: false }));
  }, []);

  const toggleLike = useCallback((songId: string) => {
    setState(s => {
      const ids = s.likedSongIds.includes(songId)
        ? s.likedSongIds.filter(id => id !== songId)
        : [...s.likedSongIds, songId];
      localStorage.setItem("likedSongs", JSON.stringify(ids));
      return { ...s, likedSongIds: ids };
    });
  }, []);

  const setVolume = useCallback((v: number) => {
    if (audioRef.current) audioRef.current.volume = v;
    setState(s => ({ ...s, volume: v }));
  }, []);

  const seekTo = useCallback((fraction: number) => {
    const audio = audioRef.current;
    if (audio && audio.duration) {
      audio.currentTime = fraction * audio.duration;
      setState(s => ({ ...s, progress: fraction }));
    }
  }, []);

  const playPrev = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setState(s => ({ ...s, progress: 0 }));
      return;
    }

    setState(s => {
      const currentIndex = songs.findIndex(song => song.id === s.currentSong?.id);
      const prevSong = songs[(currentIndex - 1 + songs.length) % songs.length];
      setTimeout(() => playSong(prevSong), 0);
      return s;
    });
  }, [playSong]);

  const addToQueue = useCallback((song: Song) => {
    setState(s => ({ ...s, queue: [...s.queue, song] }));
    toast.success(`Added "${song.title}" to queue`);
  }, []);

  useEffect(() => {
    const audio = getAudio();
    audio.volume = state.volume;

    const onLoadedMetadata = () => {
      setState(s => ({
        ...s,
        duration: audio.duration || getGeneratedTrackDuration(),
        isLoading: false,
      }));
    };

    const onTimeUpdate = () => {
      if (audio.duration) {
        setState(s => ({ ...s, progress: audio.currentTime / audio.duration }));
      }
    };

    const onEnded = () => {
      setState(s => ({ ...s, isPlaying: false, progress: 0 }));
      playNextSong();
    };

    const onError = () => {
      toast.error("Failed to load generated audio");
      setState(s => ({ ...s, isPlaying: false, isLoading: false }));
    };

    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
  }, [getAudio, playNextSong, state.volume]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  return (
    <PlayerContext.Provider
      value={{
        ...state,
        playSong,
        togglePlay,
        toggleLike,
        setVolume,
        seekTo,
        playNext: playNextSong,
        playPrev,
        addToQueue,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}
