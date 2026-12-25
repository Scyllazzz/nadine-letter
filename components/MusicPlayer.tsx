"use client";

import { useRef, useState } from "react";
import { Music2, Pause, Play } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  async function toggleMusic() {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/background.mp3"
        loop
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />

      <button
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