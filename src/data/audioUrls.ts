import type { Song } from "@/data/songs";

const SAMPLE_RATE = 22_050;
const TRACK_SECONDS = 24;
const cachedUrls = new Map<string, string>();

const MOOD_PROGRESSIONS: Record<string, number[]> = {
  angry: [0, 3, 5, 4],
  chill: [0, 5, 3, 4],
  dreamy: [0, 5, 4, 3],
  energetic: [0, 4, 5, 3],
  happy: [0, 4, 3, 5],
  romantic: [0, 3, 4, 5],
  sad: [0, 5, 3, 1],
};

const SCALE_INTERVALS = [0, 2, 4, 7, 9, 12];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function midiToHz(midi: number) {
  return 440 * 2 ** ((midi - 69) / 12);
}

function writeString(view: DataView, offset: number, value: string) {
  for (let index = 0; index < value.length; index += 1) {
    view.setUint8(offset + index, value.charCodeAt(index));
  }
}

function createWavBlob(samples: Float32Array) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  writeString(view, 0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(view, 8, "WAVE");
  writeString(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, "data");
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let index = 0; index < samples.length; index += 1) {
    const sample = clamp(samples[index], -1, 1);
    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: "audio/wav" });
}

function renderSong(song: Song) {
  const totalSamples = SAMPLE_RATE * TRACK_SECONDS;
  const samples = new Float32Array(totalSamples);
  const bpm = clamp(song.tempo, 55, 170);
  const beatSeconds = 60 / bpm;
  const beatSamples = Math.floor(beatSeconds * SAMPLE_RATE);
  const progression = MOOD_PROGRESSIONS[song.mood] ?? MOOD_PROGRESSIONS.happy;
  const rootMidi = 48 + Math.round(song.valence * 8) - Math.round(song.acousticness * 5);
  const melodyBase = rootMidi + 12 + Math.round(song.energy * 5);
  const leadGain = 0.18 + song.energy * 0.14;
  const padGain = 0.08 + song.acousticness * 0.08;
  const bassGain = 0.12 + song.danceability * 0.08;
  const drumGain = 0.16 + song.energy * 0.08;

  for (let sampleIndex = 0; sampleIndex < totalSamples; sampleIndex += 1) {
    const t = sampleIndex / SAMPLE_RATE;
    const beatPosition = t / beatSeconds;
    const beatIndex = Math.floor(beatPosition);
    const phaseInBeat = beatPosition - beatIndex;
    const barIndex = Math.floor(beatIndex / 4);
    const chordDegree = progression[barIndex % progression.length];
    const chordRoot = rootMidi + chordDegree;
    const melodyDegree = SCALE_INTERVALS[(beatIndex + Number(song.id)) % SCALE_INTERVALS.length];
    const melodyFreq = midiToHz(melodyBase + chordDegree + melodyDegree);
    const harmonyFreq = midiToHz(chordRoot + 7);
    const bassFreq = midiToHz(chordRoot - 12);
    const leadWave = Math.sin(2 * Math.PI * melodyFreq * t);
    const pulseWave = Math.sign(Math.sin(2 * Math.PI * harmonyFreq * t)) * 0.45;
    const bassWave = Math.sin(2 * Math.PI * bassFreq * t);
    const leadEnvelope = Math.exp(-phaseInBeat * (3.2 - song.energy * 1.4));
    const padEnvelope = 0.55 + 0.45 * Math.sin(2 * Math.PI * (1 / (beatSeconds * 8)) * t);
    const kickEnvelope = phaseInBeat < 0.14 ? Math.exp(-phaseInBeat * 28) : 0;
    const kickWave = kickEnvelope * Math.sin(2 * Math.PI * (110 - phaseInBeat * 280) * t);
    const hatPosition = (t / (beatSeconds / 2)) % 1;
    const hatEnvelope = hatPosition < 0.08 ? (1 - hatPosition / 0.08) : 0;
    const hatWave = hatEnvelope * (Math.random() * 2 - 1) * 0.35;

    samples[sampleIndex] =
      leadWave * leadEnvelope * leadGain +
      pulseWave * padEnvelope * padGain +
      bassWave * 0.6 * bassGain +
      kickWave * drumGain +
      hatWave * drumGain * 0.35;
  }

  return samples;
}

export function getAudioUrl(song: Song): string {
  const cachedUrl = cachedUrls.get(song.id);
  if (cachedUrl) return cachedUrl;

  const samples = renderSong(song);
  const blob = createWavBlob(samples);
  const url = URL.createObjectURL(blob);
  cachedUrls.set(song.id, url);
  return url;
}

export function getGeneratedTrackDuration() {
  return TRACK_SECONDS;
}
