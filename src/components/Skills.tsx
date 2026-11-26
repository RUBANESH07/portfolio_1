import { useState } from 'react';
import { skillCategories, skills, type SkillCategory } from '../data';
import Icon from './Icon';

type Filter = 'All' | SkillCategory;
const filters: Filter[] = ['All', ...skillCategories];

function Skills() {
  const [filter, setFilter] = useState<Filter>('All');
  const visible = filter === 'All' ? skills : skills.filter((s) => s.category === filter);
  const count = (f: Filter) => (f === 'All' ? skills.length : skills.filter((s) => s.category === f).length);

  return (
    <section id="skills" className="skills-page mx-auto w-full max-w-7xl px-margin py-space-xl">
      <div className="skills-title-row mb-space-lg flex items-center gap-space-sm">
        <h2 className="skills-title font-headline-lg text-headline-lg font-bold text-on-surface">
          My <span className="text-primary-container">Skills</span>
        </h2>
        <div className="skills-title-line h-[2px] w-16 bg-primary-container shadow-[0_0_8px_rgba(229,9,20,0.7)]" />
      </div>

      {/* Filter */}
      <div className="skills-filter-bar mb-space-lg flex flex-wrap gap-2" role="tablist" aria-label="Filter skills">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`skills-filter-button rounded-full border px-4 py-1.5 font-label-lg text-label-lg transition-all ${
              filter === f
                ? 'border-primary-container bg-primary-container text-on-primary-container shadow-[0_0_18px_rgba(229,9,20,0.5)]'
                : 'border-primary-container/25 bg-surface-container-low text-on-surface-variant hover:border-primary-container/60 hover:text-on-surface'
            }`}
          >
            {f} <span className="ml-1 text-[11px] opacity-70">{count(f)}</span>
          </button>
        ))}
      </div>

      {/* key=filter remounts the grid so the pop-in animation replays on every filter change */}
      <div key={filter} className="skills-grid grid grid-cols-2 content-start lg:min-h-[420px] gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {visible.map((s, i) => (
          <div
            key={s.name}
            style={{ animationDelay: `${i * 40}ms` }}
            className={`skills-tile skill-pop group flex cursor-default items-center rounded-xl border border-primary-container/25 bg-surface-container-low p-space-md relative transition-all duration-300 hover:z-10 hover:scale-[1.2] hover:border-primary-container hover:bg-surface-container hover:shadow-[0_0_14px_rgba(229,9,20,0.9),0_0_36px_rgba(229,9,20,0.55),inset_0_0_18px_rgba(229,9,20,0.25)]`}
          >
            <div className="skills-tile-content skill-vibrate flex min-w-0 items-center gap-3">
              <div className="skills-tile-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-container-high transition-transform group-hover:scale-110">
                <Icon name={s.icon} className={`${s.color} text-[22px]`} />
              </div>
              <div className="min-w-0">
                <div className="skills-tile-name font-body-md leading-tight text-body-md font-semibold text-on-surface">{s.name}</div>
                {filter === 'All' && (
                  <div className="skills-tile-category font-label-sm text-[10px] text-on-surface-variant">{s.category}</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
