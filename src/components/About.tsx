import Icon from './Icon';

const stats = [
  { icon: 'badge', title: '2 Years', sub: 'Experience' },
  { icon: 'code_blocks', title: '6+ Projects', sub: 'Real-Time Projects Completed' },
  { icon: 'lightbulb', title: 'Always Learning', sub: '& Innovating' },
];

function About() {
  return (
    <section id="about" className="about-page mx-auto w-full max-w-7xl px-margin py-space-xl">
      <div className="about-grid grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="about-bio-card flex flex-col justify-between transition-transform duration-500 ease-out hover:scale-[1.03] rounded-2xl border border-primary-container/25 bg-surface-container-low p-space-lg shadow-lg lg:col-span-5">
          <div>
            <div className="about-title-row mb-space-md flex items-center gap-space-sm">
              <h2 className="about-title font-headline-lg text-headline-lg font-bold text-on-surface">
                About <span className="text-primary-container">Me</span>
              </h2>
              <div className="about-title-line h-[2px] flex-1 bg-gradient-to-r from-primary-container to-transparent" />
            </div>
            <p className="about-text mb-space-lg font-body-md text-body-md leading-relaxed text-on-surface-variant">
              I&apos;m Rubanesh, an AI &amp; Machine Learning Engineer with a deep passion for designing intelligent,
              scalable, and user-centric systems. I specialize in deep neural architectures, computer vision
              pipelines, and full-stack integration to solve complex real-world challenges.
            </p>
          </div>
          <div>
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="about-button inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-6 py-2.5 font-label-lg text-label-lg text-on-surface transition-all hover:bg-primary-container hover:text-on-primary-container hover:shadow-[0_0_15px_rgba(229,9,20,0.4)]"
            >
              <span>Know More</span>
              <Icon name="arrow_forward" className="text-[16px]" />
            </button>
          </div>
        </div>

        <div className="about-stats flex flex-col justify-between gap-3 lg:col-span-3">
          {stats.map((s) => (
            <div key={s.title} className="about-stat-card flex items-center gap-space-md transition-transform duration-500 ease-out hover:scale-105 rounded-xl border border-primary-container/25 bg-surface-container-low p-space-md shadow-sm">
              <div className="about-stat-icon flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-high text-primary-container shadow-sm">
                <Icon name={s.icon} className="text-[20px]" />
              </div>
              <div>
                <div className="about-stat-value font-headline-sm text-headline-sm font-bold text-on-surface">{s.title}</div>
                <div className="about-stat-label font-body-sm text-body-sm text-on-surface-variant">{s.sub}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="about-page-image-box group relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-2xl border border-primary-container/25 bg-surface-container-lowest shadow-lg lg:col-span-4">
          <img
            src="/assets/about-ai-chip.webp"
            alt="Glowing red AI processor chip on a circuit board"
            loading="lazy"
            className="about-page-image absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="about-page-image-fade absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface/40" />
        </div>
      </div>
    </section>
  );
}

export default About;
