import { useEffect, useState } from 'react';
import { projects } from '../data';
import Icon from './Icon';

const N = projects.length;
const STEP = 360 / N; // degrees between cards on the drum
const CARD_W = 300; // px (portrait card)
const CARD_H = 505; // px
const RADIUS = 330; // px, distance from the drum axis to each card
const AUTOPLAY_MS = 3500;

/** Shortest signed distance (in slides) from the active slide to slide i on the loop. */
function offsetFrom(active: number, i: number) {
  let d = (((i - active) % N) + N) % N;
  if (d > N / 2) d -= N;
  return d;
}

interface LinkButtonProps {
  href: string;
  icon: string;
  label: string;
  primary?: boolean;
}

/** Link button for a project. Greyed out and inactive until a URL is set in data.ts. */
function LinkButton({ href, icon, label, primary }: LinkButtonProps) {
  const base =
    'inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 font-label-lg text-[12px] transition-all';
  if (!href) {
    return (
      <span
        title="Link coming soon"
        aria-disabled="true"
        className={`projects-card-button-disabled ${base} cursor-not-allowed border border-white/10 text-on-surface-variant/50`}
      >
        <Icon name={icon} className="text-[16px]" />
        {label}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`projects-card-button ${base} ${
        primary
          ? 'bg-primary-container text-on-primary-container shadow-[0_0_15px_rgba(229,9,20,0.4)] hover:shadow-[0_0_22px_rgba(229,9,20,0.7)]'
          : 'border border-primary-container/50 text-on-surface hover:bg-primary-container/15'
      }`}
    >
      <Icon name={icon} className="text-[16px]" />
      {label}
    </a>
  );
}

function Projects() {
  // `index` keeps counting up/down so the drum always spins the short way round
  const [index, setIndex] = useState(0);
  const active = ((index % N) + N) % N;

  // Advance one project at a time; the timer restarts after every change (auto or manual)
  useEffect(() => {
    const id = window.setTimeout(() => setIndex((v) => v + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index]);

  const goTo = (target: number) => {
    // rotate the short way to the target slide
    setIndex((v) => v + offsetFrom(((v % N) + N) % N, target));
  };

  return (
    <section id="projects" className="projects-page mx-auto w-full max-w-7xl px-margin py-space-xl">
      <div className="projects-title-row mb-space-lg flex items-center gap-space-sm">
        <h2 className="projects-title font-headline-lg text-headline-lg font-bold text-on-surface">
          My <span className="text-primary-container">Projects</span>
        </h2>
        <div className="projects-title-line h-[2px] w-16 bg-primary-container shadow-[0_0_8px_rgba(229,9,20,0.7)]" />
        <span className="projects-counter ml-auto font-label-sm text-label-sm tracking-[0.2em] text-on-surface-variant">
          {String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
        </span>
      </div>

      <div
        className="projects-slider flex flex-col items-center gap-6"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') setIndex((v) => v + 1);
          if (e.key === 'ArrowLeft') setIndex((v) => v - 1);
        }}
      >
        {/* 3D barrel, spinning horizontally */}
        <div
          className="projects-drum-view relative w-full [mask-image:linear-gradient(to_right,transparent_0%,#000_18%,#000_82%,transparent_100%)]"
          style={{ perspective: '1600px', height: CARD_H + 40 }}
        >
          <div
            className="projects-drum absolute left-1/2 top-5 h-0 w-0"
            style={{
              transformStyle: 'preserve-3d',
              transform: `translateZ(-${RADIUS}px) rotateY(${-index * STEP}deg)`,
              transition: 'transform 1500ms cubic-bezier(0.45, 0, 0.25, 1)',
            }}
          >
            {projects.map((p, i) => {
              const d = Math.abs(offsetFrom(active, i));
              return (
                <article
                  key={p.title}
                  onClick={() => goTo(i)}
                  className={`projects-card group absolute top-0 flex cursor-pointer flex-col gap-space-md rounded-2xl border bg-surface-container-low p-space-md shadow-md transition-[opacity,border-color,box-shadow] duration-[1500ms] ease-in-out ${
                    d === 0
                      ? 'border-primary-container/60 shadow-[0_0_35px_rgba(229,9,20,0.25)]'
                      : 'border-primary-container/20'
                  }`}
                  style={{
                    width: CARD_W,
                    height: CARD_H,
                    marginLeft: -CARD_W / 2,
                    transform: `rotateY(${i * STEP}deg) translateZ(${RADIUS}px)`,
                    backfaceVisibility: 'hidden',
                    opacity: d === 0 ? 1 : d === 1 ? 0.55 : 0,
                  }}
                  aria-hidden={d !== 0}
                >
                  <div className="projects-card-image-box relative h-48 w-full flex-shrink-0 overflow-hidden rounded-xl">
                    <img
                      src={p.image}
                      alt={p.alt}
                      loading="lazy"
                      className="projects-card-image h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="projects-card-body flex min-h-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="projects-card-badge mb-2 inline-flex rounded-full bg-primary-container px-2.5 py-0.5 font-label-sm text-[10px] uppercase tracking-wide text-on-primary-container">
                        {p.badge}
                      </div>
                      <h3 className="projects-card-title flex items-start gap-1 font-headline-sm text-headline-sm font-bold text-on-surface">
                        <span className="line-clamp-2">{p.title}</span>
                        <Icon name="arrow_forward" className="mt-0.5 shrink-0 text-[18px] text-primary-container" />
                      </h3>
                      <p className="projects-card-text mt-1 line-clamp-3 font-body-sm text-body-sm text-on-surface-variant">
                        {p.description}
                      </p>
                    </div>
                    <div className="projects-card-footer space-y-3">
                      <div className="projects-card-tags flex flex-wrap items-center gap-x-2 font-label-sm text-[11px] text-on-surface-variant/70">
                        {p.tags.map((t, k) => (
                          <span key={t}>
                            {k > 0 && '• '}
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="projects-card-buttons flex gap-2">
                        <LinkButton href={p.github} icon="code" label="Code" />
                        <LinkButton href={p.site} icon="open_in_new" label="Live Site" primary />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Horizontal controls */}
        <div className="projects-controls flex items-center gap-4">
          <button
            onClick={() => setIndex((v) => v - 1)}
            aria-label="Previous project"
            className="projects-arrow-button flex h-10 w-10 items-center justify-center rounded-full border border-primary-container/40 bg-surface-container-low text-on-surface transition hover:bg-primary-container"
          >
            <Icon name="keyboard_arrow_left" className="text-[22px]" />
          </button>
          <div className="projects-dots flex items-center gap-2">
            {projects.map((p, i) => (
              <button
                key={p.title}
                onClick={() => goTo(i)}
                aria-label={`Show project ${i + 1}`}
                className={`projects-dot h-1.5 rounded-full transition-all duration-500 ${
                  i === active
                    ? 'w-7 bg-primary-container shadow-[0_0_10px_rgba(229,9,20,0.8)]'
                    : 'w-1.5 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setIndex((v) => v + 1)}
            aria-label="Next project"
            className="projects-arrow-button flex h-10 w-10 items-center justify-center rounded-full border border-primary-container/40 bg-surface-container-low text-on-surface transition hover:bg-primary-container"
          >
            <Icon name="keyboard_arrow_right" className="text-[22px]" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Projects;
