import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * Manages playback and Web Audio API frequency analysis for "Mulla" by Job Kurian.
 * Exposes an audioEnergy ref (0..1) that the 3D scene reads at 60fps without React re-renders.
 */
export function useMullaAudio() {
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);
  const audioEnergyRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [hasStarted, setHasStarted] = useState(false);

  const setupAnalyser = useCallback(() => {
    if (!audioRef.current || audioCtxRef.current) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaElementSource(audioRef.current);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.82;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      dataArrayRef.current = new Uint8Array(analyser.frequencyBinCount);
    } catch {
      // Fallback gracefully if Web Audio API is restricted
    }
  }, []);

  useEffect(() => {
    const START_TIME = 38;
    const audio = new Audio(`${import.meta.env.BASE_URL}audio/mulla.mp3`);
    audio.volume = volume;
    audio.preload = 'auto';
    audioRef.current = audio;

    const onTimeUpdate = () => {
      if (audio.duration && audio.duration > START_TIME) {
        const elapsed = Math.max(0, audio.currentTime - START_TIME);
        setProgress(elapsed / (audio.duration - START_TIME));
      }
    };
    const onLoadedMetadata = () => {
      setDuration(audio.duration || 0);
      if (audio.currentTime < START_TIME) {
        audio.currentTime = START_TIME;
      }
    };
    const onEnded = () => {
      audio.currentTime = START_TIME;
      audio.play().catch(() => {});
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    let rafId;
    const sampleEnergy = () => {
      if (analyserRef.current && dataArrayRef.current && !audio.paused) {
        analyserRef.current.getByteFrequencyData(dataArrayRef.current);
        let sum = 0;
        const bins = Math.min(20, dataArrayRef.current.length);
        for (let i = 0; i < bins; i++) {
          sum += dataArrayRef.current[i];
        }
        audioEnergyRef.current = sum / (bins * 255);
      } else {
        audioEnergyRef.current *= 0.92;
      }
      rafId = requestAnimationFrame(sampleEnergy);
    };
    rafId = requestAnimationFrame(sampleEnergy);

    return () => {
      cancelAnimationFrame(rafId);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.pause();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const startMusic = useCallback(async () => {
    if (!audioRef.current) return;
    setupAnalyser();
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      await audioCtxRef.current.resume().catch(() => {});
    }
    if (audioRef.current.currentTime < 38) {
      audioRef.current.currentTime = 38;
    }
    try {
      await audioRef.current.play();
      setHasStarted(true);
    } catch {
      setHasStarted(true);
    }
  }, [setupAnalyser]);

  const togglePlay = useCallback(async () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      await startMusic();
    } else {
      audioRef.current.pause();
    }
  }, [startMusic]);

  const seek = useCallback((ratio) => {
    if (!audioRef.current || !audioRef.current.duration) return;
    const startOffset = 38;
    const playable = Math.max(0, audioRef.current.duration - startOffset);
    audioRef.current.currentTime = startOffset + ratio * playable;
  }, []);

  return {
    isPlaying,
    progress,
    duration,
    volume,
    setVolume,
    hasStarted,
    startMusic,
    togglePlay,
    seek,
    audioEnergyRef,
    analyserRef,
  };
}
