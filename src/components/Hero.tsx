import { useEffect, useState } from 'react';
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

const BUBBLE_COLS = 9;
const BUBBLE_ROWS = 11;
const IMG_SRC = '/assets/hero.webp';
const IMG_RATIO = 1042 / 1233;

/** One square piece of the portrait: when the mouse is over it, the piece rises smoothly off the photo with a 3D tilt that follows the pointer. */
function Bubble({ col, row }: { col: number; row: number }) {
  const tilt = (e: React.MouseEvent<HTMLSpanElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty('--ry', `${(x * 16).toFixed(1)}deg`);
    e.currentTarget.style.setProperty('--rx', `${(-y * 16).toFixed(1)}deg`);
  };
  return (
    <span onMouseMove={tilt} className="home-bubble pointer-events-auto block h-full w-full cursor-pointer">
      <span
        className="home-bubble-piece block h-full w-full"
        style={{
          backgroundImage: `url(${IMG_SRC})`,
          backgroundSize: `${BUBBLE_COLS * 100}% ${BUBBLE_ROWS * 100}%`,
          backgroundPosition: `${(col / (BUBBLE_COLS - 1)) * 100}% ${(row / (BUBBLE_ROWS - 1)) * 100}%`,
        }}
      />
    </span>
  );
}

/** Which grid cells actually contain part of the person (alpha > threshold), measured from the image itself. */
function useFilledCells() {
  const [cells, setCells] = useState<boolean[] | null>(null);
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const w = BUBBLE_COLS * 8;
      const h = BUBBLE_ROWS * 8;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, w, h);
      const data = ctx.getImageData(0, 0, w, h).data;
      const out: boolean[] = [];
      for (let r = 0; r < BUBBLE_ROWS; r++) {
        for (let c = 0; c < BUBBLE_COLS; c++) {
          let sum = 0;
          for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) sum += data[((r * 8 + y) * w + c * 8 + x) * 4 + 3];
          out.push(sum / 64 / 255 > 0.04);
        }
      }
      setCells(out);
    };
    img.src = IMG_SRC;
  }, []);
  return cells;
}

function Hero() {
  const filled = useFilledCells();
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
        {/* Normal portrait; an invisible grid of tiles on top lifts the touched piece of the photo into a 3D bubble that jumps */}
        <div className="home-page-image relative -mt-5 box-border flex h-full w-full origin-top-right items-end justify-end pt-8 lg:-translate-x-[10%] lg:-translate-y-[6%] lg:scale-[1.85] [mask-image:linear-gradient(to_right,transparent_0%,#000_12%)]">
          <div
            className="home-bubbles relative h-full max-w-full select-none"
            style={{
              aspectRatio: String(IMG_RATIO),
            }}
          >
            <img src={IMG_SRC} alt="Rubanesh" className="home-portrait-img absolute inset-0 h-full w-full select-none" draggable={false} />
            <div
              className="absolute inset-0 grid"
              style={{
                gridTemplateColumns: `repeat(${BUBBLE_COLS}, 1fr)`,
                gridTemplateRows: `repeat(${BUBBLE_ROWS}, 1fr)`,
              }}
            >
            {filled?.map((on, i) =>
              on ? (
                <Bubble key={i} col={i % BUBBLE_COLS} row={Math.floor(i / BUBBLE_COLS)} />
              ) : (
                <span key={i} />
              ),
            )}
            </div>
          </div>
        </div>
        {/* 20% dark tint over the portrait */}
        <div className="home-page-image-dim pointer-events-none absolute inset-0 bg-black/30" />
        {/* Bottom fade into the next section */}
        <div className="home-page-image-fade absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0b0b0e] to-transparent" />
      </div>

      <div className="home-page-content pointer-events-none relative z-10 mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 items-start gap-12 px-margin pb-space-xl pt-32 lg:pt-36 lg:grid-cols-12">
        {/* Left column */}
        <div className="home-page-text pointer-events-auto z-10 flex flex-col justify-center lg:col-span-7">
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

          <h2 className="home-role mb-space-md w-fit origin-left cursor-default font-headline-lg text-headline-lg font-bold tracking-normal text-on-surface transition-transform duration-500 ease-out hover:scale-110">
            AI &amp; Machine Learning Engineer
          </h2>

          <p className="home-tagline mb-space-xl max-w-xl origin-left cursor-default font-body-lg text-body-lg text-on-surface-variant transition-transform duration-500 ease-out hover:scale-110">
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
