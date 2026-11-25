import { useState } from 'react';
import { coreStack } from '../data';
import Icon from './Icon';

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const NAME = 'Rubanesh';

/** One letter of the name: hops once each time the mouse touches it. Keeps its slice of the red-to-white gradient. */
function JumpLetter({ char, index }: { char: string; index: number }) {
  const [jumping, setJumping] = useState(false);
  const last = NAME.length - 1;
  return (
    <span
      onMouseEnter={() => setJumping(true)}
      onAnimationEnd={() => setJumping(false)}
      className={`home-name-letter inline-block cursor-default bg-clip-text pr-[0.08em] -mr-[0.08em] text-transparent ${jumping ? 'letter-jump' : ''}`}
      style={{
        backgroundImage: 'linear-gradient(to right, #e50914 0%, #ffffff 45%, #ffffff 100%)',
        backgroundSize: `${NAME.length * 100}% 100%`,
        backgroundPosition: `${(index / last) * 100}% 0`,
      }}
    >
      {char}
    </span>
  );
}

function Hero() {
  return (
    <section id="home" className="home-page relative min-h-screen w-full">
      {/* Portrait: covers ~63% of the home section (mount a three.js canvas here later if you like) */}
      <div className="home-page-image-box pointer-events-none absolute bottom-0 right-0 h-full w-full overflow-hidden opacity-40 lg:w-[75%] lg:opacity-100">
        {/* Backdrop recreated from the reference: dark base, red neon frame, rim light, particles */}
        <div className="home-page-image-backdrop absolute inset-0 [mask-image:linear-gradient(to_right,transparent_0%,#000_35%)]">
          <div className="home-page-image-glow absolute inset-0 bg-gradient-to-l from-primary-container/30 via-primary-container/5 to-transparent" />
          {/* Frame + particles follow the portrait so they stay centred behind it */}
          <div className="home-page-image-shapes absolute inset-0 lg:-translate-x-[10%]">
            <div className="home-page-image-frame absolute right-[6%] top-[30%] aspect-square w-[38%] rotate-[14deg] border-2 border-primary-container shadow-[0_0_45px_rgba(229,9,20,0.8),inset_0_0_45px_rgba(229,9,20,0.35)]" />
            <div className="home-page-image-frame-outline absolute right-[3%] top-[26%] aspect-square w-[44%] rotate-[14deg] border border-primary-container/30" />
            <span className="home-page-image-dot absolute right-[20%] top-[18%] h-1.5 w-1.5 rounded-full bg-primary-container shadow-[0_0_10px_#e50914]" />
            <span className="home-page-image-dot absolute right-[9%] top-[48%] h-1 w-1 rounded-full bg-primary-container shadow-[0_0_8px_#e50914]" />
            <span className="home-page-image-dot absolute right-[30%] top-[64%] h-1 w-1 rounded-full bg-primary shadow-[0_0_8px_#ffb4aa]" />
            <span className="home-page-image-dot absolute right-[4%] top-[70%] h-1.5 w-1.5 rounded-full bg-primary-container shadow-[0_0_10px_#e50914]" />
          </div>
        </div>
        <img
          src="/assets/hero.webp"
          alt="Rubanesh"
          className="home-page-image relative h-full w-full select-none box-border origin-top-right -mt-5 pt-8 lg:-translate-x-[10%] lg:-translate-y-[6%] lg:scale-[1.54] object-contain object-right-bottom [mask-image:linear-gradient(to_right,transparent_0%,#000_12%)]"
        />
        {/* Bottom fade into the next section */}
        <div className="home-page-image-fade absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0b0b0e] to-transparent" />
      </div>

      <div className="home-page-content relative z-10 mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 items-start gap-12 px-margin pb-space-xl pt-32 lg:pt-36 lg:grid-cols-12">
        {/* Left column */}
        <div className="home-page-text z-10 flex flex-col justify-center lg:col-span-7">
          <div className="home-hello mb-space-sm flex items-center gap-space-sm">
            <span className="home-hello-text font-label-sm text-label-sm uppercase tracking-[0.25em] text-on-surface-variant">
              HELLO, I&apos;M
            </span>
            <div className="home-hello-line h-[2px] w-12 bg-primary-container shadow-[0_0_8px_rgba(229,9,20,0.8)]" />
          </div>

          <h1 className="home-name mb-space-xs font-display-lg text-[48px] font-bold italic leading-[52px] tracking-tight drop-shadow-[0_0_24px_rgba(229,9,20,0.35)] md:text-[64px] md:leading-[68px]">
            {NAME.split('').map((c, i) => (
              <JumpLetter key={i} char={c} index={i} />
            ))}
          </h1>

          <h2 className="home-role mb-space-md font-headline-lg text-headline-lg font-bold tracking-normal text-on-surface">
            AI &amp; Machine Learning Engineer
          </h2>

          <p className="home-tagline mb-space-xl max-w-xl font-body-lg text-body-lg text-on-surface-variant">
            Building Intelligent Solutions for a{' '}
            <span className="home-tagline-highlight font-semibold text-primary-container drop-shadow-[0_0_10px_rgba(229,9,20,0.4)]">
              Smarter
            </span>{' '}
            Tomorrow..
          </p>

          <div className="home-buttons mb-space-xl flex flex-wrap items-center gap-space-md">
            <button
              onClick={() => go('projects')}
              className="home-button-primary inline-flex items-center gap-space-xs rounded-full bg-primary-container px-8 py-3.5 font-label-lg text-label-lg text-on-primary-container shadow-[0_0_25px_rgba(229,9,20,0.5)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(229,9,20,0.8)] active:scale-[0.98]"
            >
              <span>Explore My Work</span>
              <Icon name="north_east" className="text-[18px]" />
            </button>
            <a
              href="/Rubanesh_CV.pdf"
              download
              className="home-button-cv inline-flex items-center gap-space-xs rounded-full border border-white/25 bg-transparent px-8 py-3.5 font-label-lg text-label-lg text-on-surface transition-all duration-300 hover:bg-white/5 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-[0.98]"
            >
              <span>Download CV</span>
              <Icon name="download" className="text-[18px]" />
            </a>
          </div>

          {/* Core stack */}
          <div className="home-stack mb-space-xl flex flex-col gap-space-xs">
            <div className="home-stack-header flex max-w-md items-center justify-between">
              <span className="home-stack-title font-label-sm text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">
                Core Stack
              </span>
                          </div>
            <div className="home-stack-list flex flex-wrap items-center gap-3 pt-space-xs">
              {coreStack.map((s) => (
                <div
                  key={s.name}
                  className="home-stack-item group relative flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-xl border border-primary-container/25 bg-surface-container-low shadow-sm transition-all duration-300 hover:bg-surface-container-high hover:shadow-[0_0_16px_rgba(229,9,20,0.3)]"
                >
                  <Icon name={s.icon} className={`${s.color} text-[26px] transition-transform group-hover:scale-110`} />
                  <span className="home-stack-item-name mt-1 font-label-sm text-[10px] text-on-surface">{s.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="home-stats grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { icon: 'work', title: '2 Years', sub: 'ML Engineering Experience' },
              { icon: 'rocket_launch', title: '2+ Projects', sub: 'Production-Level Systems' },
            ].map((s) => (
              <div
                key={s.title}
                className="home-stat-card flex items-center gap-space-md rounded-xl border border-primary-container/25 bg-surface-container-low/90 p-space-md shadow-md backdrop-blur-md"
              >
                <div className="home-stat-icon flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-high text-primary-container shadow-[0_0_14px_rgba(229,9,20,0.3)]">
                  <Icon name={s.icon} className="text-[24px]" />
                </div>
                <div className="home-stat-text flex flex-col">
                  <span className="home-stat-value font-headline-md text-headline-md font-bold text-on-surface">{s.title}</span>
                  <span className="home-stat-label font-body-sm text-body-sm text-on-surface-variant">{s.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
