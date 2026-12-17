import { useCallback, useEffect, useRef, useState } from 'react';

// Gentle romantic chord progression in D Major (Pachelbel / Debussy inspired)
// Frequencies in Hz for warm felt-piano arpeggios and soft string pad
const PROGRESSION = [
  { bass: 146.83, notes: [293.66, 369.99, 440.0, 587.33] }, // D major
  { bass: 110.0, notes: [220.0, 277.18, 329.63, 440.0] },  // A major
  { bass: 123.47, notes: [246.94, 293.66, 369.99, 493.88] }, // B minor
  { bass: 185.0, notes: [277.18, 369.99, 440.0, 554.37] }, // F# minor
  { bass: 98.0, notes: [196.0, 246.94, 293.66, 392.0] },   // G major
  { bass: 146.83, notes: [293.66, 369.99, 440.0, 587.33] }, // D major
  { bass: 98.0, notes: [196.0, 246.94, 293.66, 392.0] },   // G major
  { bass: 110.0, notes: [220.0, 277.18, 329.63, 440.0] },  // A major
];

export function useWeddingMusic(customAudioUrl = '') {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);
  const isPlayingRef = useRef(false);

  const ensureAudioContext = useCallback(() => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      // Warm low-pass filter for felt-piano tone
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, ctx.currentTime);

      // Subtle stereo-feel delay echo
      const delay = ctx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.38, ctx.currentTime);
      const delayGain = ctx.createGain();
      delayGain.gain.setValueAtTime(0.24, ctx.currentTime);

      filter.connect(master);
      filter.connect(delay);
      delay.connect(delayGain);
      delayGain.connect(master);
      master.connect(ctx.destination);

      ctxRef.current = ctx;
      masterGainRef.current = master;
      ctxRef.current._entryNode = filter;
    }
    return ctxRef.current;
  }, []);

  const playNote = useCallback((freq, duration, volume, type = 'triangle') => {
    const ctx = ctxRef.current;
    if (!ctx || !ctx._entryNode) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(volume, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(ctx._entryNode);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }, []);

  const scheduleStep = useCallback(() => {
    if (!isPlayingRef.current) return;
    const step = stepRef.current;
    const chordIndex = Math.floor(step / 4) % PROGRESSION.length;
    const arpeggioIndex = step % 4;
    const chord = PROGRESSION[chordIndex];

    if (arpeggioIndex === 0) {
      // Soft sustained bass / pad
      playNote(chord.bass, 2.8, 0.14, 'sine');
    }

    const noteFreq = chord.notes[arpeggioIndex];
    playNote(noteFreq, 1.9, 0.11, 'triangle');

    // Occasional high octave shimmer
    if (arpeggioIndex === 2) {
      playNote(noteFreq * 2, 1.6, 0.035, 'sine');
    }

    stepRef.current += 1;
  }, [playNote]);

  const startSynth = useCallback(async () => {
    const ctx = ensureAudioContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    const master = masterGainRef.current;
    const targetGain = isMuted ? 0.0001 : 0.65;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.25);

    if (!isPlayingRef.current) {
      isPlayingRef.current = true;
      setIsPlaying(true);
      scheduleStep();
      timerRef.current = window.setInterval(scheduleStep, 680);
    }
  }, [ensureAudioContext, isMuted, scheduleStep]);

  const stopSynth = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current && masterGainRef.current) {
      masterGainRef.current.gain.setTargetAtTime(0.0001, ctxRef.current.currentTime, 0.15);
    }
  }, []);

  const play = useCallback(async () => {
    if (customAudioUrl) {
      try {
        if (!audioRef.current) {
          const audio = new Audio(customAudioUrl);
          audio.loop = true;
          audio.muted = isMuted;
          audio.volume = isMuted ? 0 : 0.65;
          audioRef.current = audio;
        }
        audioRef.current.muted = isMuted;
        audioRef.current.volume = isMuted ? 0 : 0.65;
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fall back to synthesized romantic piano if custom file is unavailable
      }
    }
    await startSynth();
  }, [customAudioUrl, isMuted, startSynth]);

  const pause = useCallback(() => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    stopSynth();
  }, [stopSynth]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const toggleMute = useCallback(() => {
    const next = !isMuted;
    setIsMuted(next);

    if (audioRef.current) {
      audioRef.current.muted = next;
      audioRef.current.volume = next ? 0 : 0.65;
    }

    if (ctxRef.current && masterGainRef.current && isPlayingRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        next ? 0.0001 : 0.65,
        ctxRef.current.currentTime,
        0.05
      );
    }
  }, [isMuted]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return {
    isPlaying,
    isMuted,
    play,
    pause,
    togglePlay,
    toggleMute,
  };
}
