'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import GlassTile from './GlassTile';

const TRACK_SRC = '/iPod Touch Ninajirachi.mp3';
const TRACK_TITLE = 'iPod Touch';
const TRACK_ARTIST = 'Ninajirachi';
/** The track fades out early; loop back to the start at this point (seconds). */
const LOOP_AT_SECONDS = 197;
const SKIP_SECONDS = 15;

const BackIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M11.5 6.2v11.6c0 .8-.9 1.2-1.5.7L2.6 12.7a.9.9 0 0 1 0-1.4L10 5.5c.6-.5 1.5-.1 1.5.7z" />
    <path d="M21.5 6.2v11.6c0 .8-.9 1.2-1.5.7l-7.4-5.8a.9.9 0 0 1 0-1.4L20 5.5c.6-.5 1.5-.1 1.5.7z" />
  </svg>
);

const ForwardIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M2.5 6.2v11.6c0 .8.9 1.2 1.5.7l7.4-5.8a.9.9 0 0 0 0-1.4L4 5.5c-.6-.5-1.5-.1-1.5.7z" />
    <path d="M12.5 6.2v11.6c0 .8.9 1.2 1.5.7l7.4-5.8a.9.9 0 0 0 0-1.4L14 5.5c-.6-.5-1.5-.1-1.5.7z" />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6 4.6v14.8c0 .9 1 1.4 1.7.9l11.4-7.4a1 1 0 0 0 0-1.8L7.7 3.7C7 3.2 6 3.7 6 4.6z" />
  </svg>
);

const PauseIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="5" y="3" width="4.6" height="18" rx="1.4" />
    <rect x="14.4" y="3" width="4.6" height="18" rx="1.4" />
  </svg>
);

/**
 * "Now Playing" card in the iOS Control Center layout, on the same glass as the
 * other menu tiles: artwork, title and artist, then back / play-pause / forward.
 * Back restarts the track, forward skips ahead, play/pause toggles playback.
 */
export default function NowPlayingCard() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(TRACK_SRC);
    audio.loop = true;
    const loopEarly = () => {
      if (audio.currentTime >= LOOP_AT_SECONDS) audio.currentTime = 0;
    };
    const syncPlaying = () => setIsPlaying(!audio.paused);
    audio.addEventListener('timeupdate', loopEarly);
    audio.addEventListener('play', syncPlaying);
    audio.addEventListener('pause', syncPlaying);
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', loopEarly);
      audio.removeEventListener('play', syncPlaying);
      audio.removeEventListener('pause', syncPlaying);
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  };

  const restart = () => {
    if (audioRef.current) audioRef.current.currentTime = 0;
  };

  const skipAhead = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.min(audio.currentTime + SKIP_SECONDS, LOOP_AT_SECONDS - 1);
  };

  return (
    <GlassTile className="np-card" role="group" aria-label={`Now playing: ${TRACK_TITLE} by ${TRACK_ARTIST}`}>
      <div className="np-in">
      <Image src="/ninajirachi_cover.jpg" alt="" width={120} height={120} className="np-art" />

      <div className="np-meta">
        <div className="np-title">{TRACK_TITLE}</div>
        <div className="np-artist">{TRACK_ARTIST}</div>
      </div>

      <div className="np-controls">
        <button type="button" className="np-btn np-btn-skip" onClick={restart} aria-label="Restart track">
          <BackIcon />
        </button>
        <button
          type="button"
          className="np-btn np-btn-play"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          aria-pressed={isPlaying}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button type="button" className="np-btn np-btn-skip" onClick={skipAhead} aria-label={`Skip ahead ${SKIP_SECONDS} seconds`}>
          <ForwardIcon />
        </button>
      </div>
      </div>
    </GlassTile>
  );
}
