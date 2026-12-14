"use client";
import { useEffect, useRef, useState } from "react";
import type { VideoDesign } from "@/lib/videos";

/** Phone-shaped player. Plays with sound on tap; for weddings the visitor can hear the film with another song. */
export function VideoPlayer({ v }: { v: VideoDesign }) {
  const vid = useRef<HTMLVideoElement>(null);
  const aud = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [song, setSong] = useState(v.songs[0].id);
  const [t, setT] = useState(0);
  const alt = v.songs.find(s => s.id === song)?.src;

  // keep the chosen song in step with the picture
  useEffect(() => {
    const V = vid.current, A = aud.current;
    if (!V) return;
    V.muted = muted || !!alt;
    if (!A) return;
    A.muted = muted;
    if (!alt) { A.pause(); return; }
    A.currentTime = V.currentTime;
    if (!V.paused) A.play().catch(() => {});
  }, [alt, muted]);

  const sync = () => { const V = vid.current, A = aud.current; if (V && A && alt && Math.abs(A.currentTime - V.currentTime) > 0.25) A.currentTime = V.currentTime; };
  const toggle = () => {
    const V = vid.current; if (!V) return;
    if (V.paused) { if (V.ended) V.currentTime = 0; V.play().catch(() => {}); } else V.pause();
  };
  const seek = (p: number) => { const V = vid.current; if (!V || !V.duration) return; V.currentTime = p * V.duration; sync(); };
  const dur = vid.current?.duration || v.seconds;

  return (
    <div className="w-full">
      <div className="relative mx-auto w-full max-w-[min(420px,calc(76svh*9/16))] rounded-[30px] sm:rounded-[38px] bg-[#11160E] p-[6px] sm:p-[8px] shadow-[0_30px_70px_rgba(17,22,14,.35)]">
        <div className="relative aspect-[9/16] rounded-[25px] sm:rounded-[31px] overflow-hidden bg-[#2F3B2C]">
          <video ref={vid} src={v.src} poster={v.poster} playsInline preload="metadata" className="absolute inset-0 w-full h-full object-cover"
            onPlay={() => { setPlaying(true); setStarted(true); if (alt) { sync(); aud.current?.play().catch(() => {}); } }}
            onPause={() => { setPlaying(false); aud.current?.pause(); }}
            onEnded={() => { setPlaying(false); aud.current?.pause(); }}
            onTimeUpdate={e => { setT(e.currentTarget.currentTime); sync(); }}
            onClick={toggle} />
          {alt && <audio ref={aud} src={alt} preload="auto" />}
          {!playing && (
            <button onClick={toggle} aria-label={started ? "Play" : `Play ${v.name} with sound`} className="absolute inset-0 grid place-items-center bg-black/15">
              <span className="w-[72px] h-[72px] rounded-full bg-[#F8F5EF]/92 grid place-items-center text-[#2F3B2C] shadow-xl">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5.5v13l11-6.5z" /></svg>
              </span>
              {!started && <span className="absolute bottom-16 left-0 right-0 text-center text-white text-[13px] tracking-[.12em] drop-shadow">TAP TO PLAY WITH SOUND</span>}
            </button>
          )}
          {started && (
            <div className="absolute inset-x-0 bottom-0 px-4 pb-4 pt-10 bg-gradient-to-t from-black/55 to-transparent flex items-center gap-3">
              <button onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="w-10 h-10 shrink-0 rounded-full bg-white/20 backdrop-blur grid place-items-center text-white">
                {playing
                  ? <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
                  : <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5.5v13l11-6.5z" /></svg>}
              </button>
              <input type="range" min={0} max={1000} value={Math.round((t / dur) * 1000) || 0} onChange={e => seek(Number(e.target.value) / 1000)}
                aria-label="Seek" className="nr-range flex-1 accent-[#F1E2BE] h-1" />
              <button onClick={() => setMuted(m => !m)} aria-label={muted ? "Turn sound on" : "Mute"} className="w-10 h-10 shrink-0 rounded-full bg-white/20 backdrop-blur grid place-items-center text-white">
                {muted
                  ? <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M4 9h4l5-4v14l-5-4H4zM17 9l4 6M21 9l-4 6" /></svg>
                  : <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M4 9h4l5-4v14l-5-4H4zM17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12" /></svg>}
              </button>
            </div>
          )}
        </div>
      </div>

      {v.songs.length > 1 && (
        <div className="mt-5 text-center">
          <p className="text-[13px] text-[#4E5E4A]">Hear it with another song</p>
          <div role="radiogroup" aria-label="Song" className="mt-2.5 flex flex-wrap justify-center gap-1.5 max-w-[460px] mx-auto">
            {v.songs.map(s => (
              <button key={s.id} role="radio" aria-checked={song === s.id} onClick={() => setSong(s.id)}
                className={`min-h-[38px] px-3.5 rounded-full border text-[13.5px] transition-colors ${song === s.id ? "bg-[#2F3B2C] text-[#F8F5EF] border-[#2F3B2C]" : "border-[#A9B5A2] bg-[#FBF8F2] hover:border-[#2F3B2C]"}`}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
