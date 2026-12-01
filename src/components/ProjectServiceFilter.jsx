import { useEffect, useRef, useState } from 'react';
import GlideSelect from './GlideSelect/GlideSelect';

// Cards shown before "Show more"; without JS every card stays visible.
const PAGE = 24;

export default function ProjectServiceFilter({ options }) {
  const [value, setValue] = useState('all');
  const rootRef = useRef(null);
  const limitRef = useRef(PAGE);
  const valueRef = useRef('all');

  const applyFilter = next => {
    valueRef.current = next;
    const cards = [...document.querySelectorAll('[data-project-card]')];
    const matches = cards.filter(card => next === 'all' || card.dataset.services.split(' ').includes(next));
    cards.forEach(card => { card.hidden = true; });
    matches.slice(0, limitRef.current).forEach(card => { card.hidden = false; });
    const count = document.querySelector('[data-project-count]');
    if (count) count.textContent = matches.length + (matches.length === 1 ? ' project' : ' projects');
    const more = document.querySelector('[data-project-more]');
    if (more) {
      const left = matches.length - Math.min(limitRef.current, matches.length);
      more.hidden = left <= 0;
      more.textContent = `Show more projects (${left})`;
    }
  };

  useEffect(() => {
    // Keep an upward-opening menu below the site's sticky navigation.
    const header = document.querySelector('[data-header]');
    if (header && rootRef.current) {
      rootRef.current.style.setProperty('--gs-viewport-top', header.getBoundingClientRect().height + 12 + 'px');
    }
    const readLocation = () => {
      const query = new URLSearchParams(window.location.search).get('service');
      const initial = options.some(option => option.value === query) ? query : 'all';
      setValue(initial);
      applyFilter(initial);
    };
    readLocation();
    const control = rootRef.current?.closest('[data-project-filter-control]');
    if (control) control.hidden = false;
    const more = document.querySelector('[data-project-more]');
    const showMore = () => {
      const firstNew = limitRef.current;
      limitRef.current += PAGE * 2;
      applyFilter(valueRef.current);
      // Move focus to the first newly shown card so keyboard users keep their place.
      const shown = [...document.querySelectorAll('[data-project-card]:not([hidden])')];
      shown[firstNew]?.querySelector('a')?.focus({ preventScroll: false });
    };
    more?.addEventListener('click', showMore);
    window.addEventListener('popstate', readLocation);
    return () => {
      window.removeEventListener('popstate', readLocation);
      more?.removeEventListener('click', showMore);
    };
  }, [options]);

  return (
    <div ref={rootRef} className="project-service-filter">
      <GlideSelect
        options={options}
        value={value}
        onChange={next => {
          setValue(next);
          limitRef.current = PAGE;
          applyFilter(next);
        }}
        ariaLabel="Filter projects by service"
        accentColor="#0f6ea5"
        surfaceColor="#ffffff"
        highlightColor="#deecf6"
        textColor="#0f1b2a"
        size="lg"
        radius={12}
        menuWidth={280}
        popDuration={180}
        glideDuration={220}
        rememberPosition
      />
    </div>
  );
}
