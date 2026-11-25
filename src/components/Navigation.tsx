import { useEffect, useState } from 'react';
import { navItems } from '../data';
import Icon from './Icon';

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

function Navigation() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);

  // Highlight the nav item for the section currently in view
  useEffect(() => {
    const onScroll = () => {
      let current = 'home';
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = (id: string) => {
    setOpen(false);
    go(id);
  };

  return (
    <header
      className={`menu-bar fixed left-0 top-0 z-50 w-full ${open ? 'bg-black/80 backdrop-blur-md md:bg-transparent md:backdrop-blur-none' : 'bg-transparent'}`}
    >
      <div className="menu-bar-inner flex h-20 w-full items-center justify-between px-margin md:px-12">
        <button onClick={() => navigate('home')} className="menu-logo flex flex-col text-left">
          <span className="menu-logo-name font-display-lg text-[22px] font-semibold uppercase leading-none tracking-[0.3em] text-on-surface">
            RUBA<span className="text-primary-container">N</span>ESH
          </span>
          <span className="menu-logo-tagline mt-1.5 font-label-sm text-[9px] uppercase tracking-[0.35em] text-on-surface-variant">
            Innovation · AI · Beyond
          </span>
        </button>

        <nav className="menu-links hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              aria-current={active === item.id ? 'page' : undefined}
              className={`menu-link relative pb-1 font-body-md text-body-md transition-colors ${
                active === item.id ? 'text-primary-container' : 'text-on-surface hover:text-primary-container'
              }`}
            >
              {item.label}
              {active === item.id && (
                <span className="menu-link-underline absolute inset-x-0 -bottom-0.5 h-[2px] bg-primary-container shadow-[0_0_8px_rgba(229,9,20,0.9)]" />
              )}
            </button>
          ))}
        </nav>

        <button onClick={() => setOpen(!open)} aria-label="Menu" className="menu-toggle-button text-on-surface md:hidden">
          <Icon name={open ? 'close' : 'menu'} className="text-[28px]" />
        </button>
      </div>

      {open && (
        <div className="menu-mobile-list space-y-1 px-margin pb-4 md:hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`menu-mobile-link block w-full rounded-lg px-space-md py-space-sm text-left font-body-md ${
                active === item.id ? 'text-primary-container' : 'text-on-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navigation;
