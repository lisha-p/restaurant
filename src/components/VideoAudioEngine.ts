import { useRef, useState, useEffect, useCallback, RefObject } from 'react';

interface VideoAudioEngineOptions {
  /** Initial mute state. Defaults to true (required for autoplay). */
  startMuted?: boolean;
  /** Volume level 0-1. Defaults to 1. */
  volume?: number;
  /** Custom event name dispatched when audio is unmuted, for coordinating with other sound systems. */
  unmutedEventName?: string;
}

interface VideoAudioEngineReturn {
  videoRef: RefObject<HTMLVideoElement | null>;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  togglePlay: () => void;
  toggleMuted: () => void;
  setVolume: (vol: number) => void;
}

/**
 * VideoAudioEngine — Dedicated hook to properly manage video playback and audio.
 *
 * Fixes React's known limitation where the `muted` JSX prop is not reactive
 * after the initial render. This hook syncs mute/volume state directly through
 * the video element's DOM properties via a ref.
 *
 * Also dispatches a window custom event when audio is unmuted, allowing
 * other audio systems (e.g. ambient background music) to gracefully pause.
 */
export function useVideoAudioEngine({
  startMuted = true,
  volume: initialVolume = 1,
  unmutedEventName = 'video-audio-unmute',
}: VideoAudioEngineOptions = {}): VideoAudioEngineReturn {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(startMuted);
  const [volume, setVolumeState] = useState(initialVolume);

  // ─── Fix: Sync muted state via DOM property ────────────────────────────────
  // React's `muted` JSX prop does NOT update after the initial render.
  // We must imperatively set `videoRef.current.muted` via a useEffect.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted]);

  // ─── Fix: Sync volume state via DOM property ───────────────────────────────
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = volume;
  }, [volume]);

  // ─── Initial setup: ensure video starts muted for autoplay ─────────────────
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = startMuted;
    video.volume = initialVolume;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ─── Play / Pause ──────────────────────────────────────────────────────────
  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!video.paused) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.error('[VideoAudioEngine] Playback failed:', err));
    }
  }, []);

  // ─── Mute / Unmute ─────────────────────────────────────────────────────────
  const toggleMuted = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const willUnmute = isMuted; // if currently muted, we are about to unmute

    // Imperatively set on the DOM element immediately (bypasses React prop bug)
    video.muted = !isMuted;
    setIsMuted((prev) => !prev);

    if (willUnmute) {
      // If we just unmuted, notify other audio systems to stop
      window.dispatchEvent(new CustomEvent(unmutedEventName, { detail: { source: 'video' } }));
    }
  }, [isMuted, unmutedEventName]);

  // ─── Volume Control ────────────────────────────────────────────────────────
  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    const video = videoRef.current;
    if (video) video.volume = clamped;
    setVolumeState(clamped);
  }, []);

  // ─── Sync React state from native video events ─────────────────────────────
  // Handles cases where the browser auto-pauses/resumes the video (e.g. tab blur)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onVolumeChange = () => {
      setIsMuted(video.muted);
      setVolumeState(video.volume);
    };

    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('volumechange', onVolumeChange);

    return () => {
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('volumechange', onVolumeChange);
    };
  }, []);

  return { videoRef, isPlaying, isMuted, volume, togglePlay, toggleMuted, setVolume };
}
