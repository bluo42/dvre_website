import Link from 'next/link';
import Cover from '@/components/Cover';
import StatusBadge from '@/components/StatusBadge';
import CountUp from '@/components/CountUp';
import HeroCarousel from '@/components/HeroCarousel';
import { funds, fundStatus, heroSlides, site, stats } from '@/lib/data';

export default function Home() {
  return (
    <>
      {/* Hero and stats share the first screen, so the stats are always in view on arrival. */}
      <div className="hero-fold">
        <HeroCarousel slides={heroSlides}>
          <h1>{site.hero.title}</h1>
          <p className="hero-sub">{site.hero.subtitle}</p>
          <Link href="/portfolio" className="btn-outline">View portfolio</Link>
        </HeroCarousel>

        <section className="stats" aria-label="Firm highlights">
          <div className="wrap stats-grid">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat-n"><CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} /></span>
                <span className="stat-l">{s.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="wrap home-funds">
        <div className="row-head">
          <h2>Our Funds</h2>
          <span className="hint">Scroll</span>
        </div>
        <div className="fund-row">
          {funds.map((f) => (
            <Link key={f.slug} href={`/funds/${f.slug}`} className="photo-card fund-card">
              <Cover src={f.photo} sizes="(max-width: 1023px) 80vw, 20vw" />
              <StatusBadge status={fundStatus(f)} />
              {f.photoRendering && <span className="render-tag">Rendering</span>}
              <span className="photo-card-tx"><b>{f.cardLabel}</b><i>{f.cardStatus}</i></span>
            </Link>
          ))}
        </div>

      </section>
    </>
  );
}
