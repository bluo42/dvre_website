'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import Cover from '@/components/Cover';

type Slide = { slug: string; name: string; src: string };

const INTERVAL = 5500; // ms each photo stays up

/** Homepage hero: completed-project photos that slide in from the right, one after another.
 *  Only the current and previous slides animate; the rest wait off-screen to the right. */
export default function HeroCarousel({ slides, children }: { slides: Slide[]; children: ReactNode }) {
  const n = slides.length;
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  // Load each photo only once it is next up, so the page doesn't fetch all of them at once.
  const [loaded, setLoaded] = useState(() => slides.map((_, k) => k < 2));

  const go = (j: number) => {
    if (j === cur) return;
    if (j === prev) {
      // The slide we want sits off-screen to the left: park it on the right first.
      setPrev(null);
      requestAnimationFrame(() => requestAnimationFrame(() => { setPrev(cur); setCur(j); }));
    } else {
      setPrev(cur);
      setCur(j);
    }
  };

  useEffect(() => {
    setLoaded((l) => (l[cur] && l[(cur + 1) % n] ? l : l.map((v, k) => v || k === cur || k === (cur + 1) % n)));
    if (n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => go((cur + 1) % n), INTERVAL);
    return () => window.clearTimeout(t);
  }, [cur, prev, n]);

  const slide = slides[cur];
  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Completed projects">
      <div className="hero-slides">
        {slides.map((s, k) => (
          <div
            key={s.slug}
            className={`hero-slide${k === cur ? ' is-current' : k === prev ? ' is-prev' : ''}`}
            aria-hidden={k !== cur}
          >
            {(loaded[k] || k === cur) && <Cover src={s.src} sizes="100vw" priority={k === 0} alt={`${s.name}, a completed DVRE project`} />}
          </div>
        ))}
      </div>
      <div className="hero-shade" />
      <div className="hero-copy">{children}</div>
      <div className="hero-foot">
        <Link href={`/projects/${slide.slug}`} className="hero-cap" aria-live="polite">
          <b>{slide.name}</b> · Completed
        </Link>
        <div className="hero-dots">
          {slides.map((s, k) => (
            <button
              key={s.slug}
              type="button"
              className={`hero-dot${k === cur ? ' is-on' : ''}`}
              aria-label={`Show ${s.name}`}
              aria-current={k === cur}
              onClick={() => go(k)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
