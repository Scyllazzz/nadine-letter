
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Music2, Pause, Play } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const startMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setPlaying(true);
    } catch (error) {
      setPlaying(false);
      console.log("Autoplay belum diizinkan oleh browser:", error);
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Coba autoplay ketika halaman pertama kali dibuka.
    const tryAutoplay = async () => {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        // Browser memblokir autoplay.
        // Tunggu interaksi pertama pengunjung.
      }
    };

    const playAfterInteraction = () => {
      void startMusic();

      window.removeEventListener("pointerdown", playAfterInteraction);
      window.removeEventListener("keydown", playAfterInteraction);
      window.removeEventListener("touchstart", playAfterInteraction);
    };

    // Pasang fallback sebelum mencoba autoplay.
    window.addEventListener("pointerdown", playAfterInteraction);
    window.addEventListener("keydown", playAfterInteraction);
    window.addEventListener("touchstart", playAfterInteraction);

    void tryAutoplay();

    return () => {
      window.removeEventListener("pointerdown", playAfterInteraction);
      window.removeEventListener("keydown", playAfterInteraction);
      window.removeEventListener("touchstart", playAfterInteraction);
    };
  }, [startMusic]);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setPlaying(false);
    } else {
      await startMusic();
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/kiss%20me.mp3"
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <button
        type="button"
        onClick={toggleMusic}
        className="music-button"
        aria-label={playing ? "Pause music" : "Play music"}
      >
        {playing ? <Pause size={17} /> : <Play size={17} />}
        <span>{playing ? "Pause music" : "Play music"}</span>
        <Music2 size={16} />
      </button>
    </>
  );
}
