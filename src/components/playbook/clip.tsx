"use client";

import { useEffect, useRef, useState } from "react";

/** A silent looping clip that plays only while it is on screen, and stays still for anyone who prefers less motion. */
export function Clip({ slug, alt }: { slug: string; alt: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) el.pause();
        else if (!stopped.current) el.play().catch(() => {}); // the browser may refuse, e.g. in low power mode; the still stays
      },
      { threshold: 0.35 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    const el = video.current!;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <>
      <video
        ref={video}
        src={`/playbook/${slug}.mp4`}
        poster={`/playbook/${slug}.webp`}
        aria-label={alt}
        role="img"
        width={800}
        height={500}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="aspect-[16/10] w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause clip" : "Play clip"}
        className="absolute bottom-2 right-2 z-10 grid size-8 cursor-pointer place-items-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
      >
        <svg viewBox="0 0 10 10" className="size-2.5" fill="currentColor" aria-hidden>
          {playing ? <path d="M1.5 1h2.6v8H1.5zM5.9 1h2.6v8H5.9z" /> : <path d="M2 .8v8.4L9 5z" />}
        </svg>
      </button>
    </>
  );
}
