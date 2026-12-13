import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { initialAnchor } from './initialAnchor.ts';
import { usePageMotion } from './usePageMotion.ts';
import { profile } from '../data/profile.ts';
import { catalogPath } from '../data/routing.ts';

type Props = {
  page: 'home' | 'catalog' | 'project' | 'not-found';
  children: ReactNode;
};

const navigation = [
  { href: catalogPath, label: 'Проекты' },
  { href: '/#about', label: 'Обо мне' },
  { href: '/#resumes', label: 'Резюме' },
  { href: '#contacts', label: 'Контакты' },
];

function useActiveSection(page: Props['page']) {
  const fallback = page === 'catalog' || page === 'project' ? catalogPath : '';
  const [active, setActive] = useState(fallback);
  useEffect(() => {
    const projects = document.getElementById('projects');
    const about = document.getElementById('about');
    const resumes = document.getElementById('resumes');
    const contacts = document.getElementById('contacts');
    let frame = 0;
    function update() {
      frame = 0;
      const line = Math.max(84, window.innerHeight * 0.32);
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const footerVisible = contacts && contacts.getBoundingClientRect().top < window.innerHeight;
      let current = fallback;
      if (projects && projects.getBoundingClientRect().top <= line) current = catalogPath;
      if (about && about.getBoundingClientRect().top <= line) current = '/#about';
      if (
        resumes &&
        resumes.getBoundingClientRect().top <= Math.max(line, window.innerHeight * 0.6)
      )
        current = '/#resumes';
      // Both anchors can end at the same scroll position on a tall screen.
      if (footerVisible && atEnd && window.scrollY > 0) {
        current =
          resumes &&
          resumes.getBoundingClientRect().bottom > line &&
          window.location.hash === '#resumes'
            ? '/#resumes'
            : '#contacts';
      }
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, [fallback]);
  return active;
}

export function SiteLayout({ page, children }: Props) {
  usePageMotion();
  const active = useActiveSection(page);
  const menuRef = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function closeOutside(event: Event) {
      const menu = menuRef.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target))
        menu.open = false;
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, []);
  useLayoutEffect(() => {
    const navigation = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;
    // Safari can restore scroll before React has rendered the full document.
    if (page === 'home' && navigation?.type === 'reload') {
      const top = window.history.state?.portfolioScrollY;
      if (Number.isFinite(top)) window.scrollTo({ top, behavior: 'instant' });
    }
    const id = initialAnchor(window.location.hash, navigation?.type);
    if (id) document.getElementById(id)?.scrollIntoView();
    if (page !== 'home') return;
    function rememberPosition() {
      window.history.replaceState(
        { ...window.history.state, portfolioScrollY: window.scrollY },
        '',
      );
    }
    window.addEventListener('pagehide', rememberPosition);
    return () => window.removeEventListener('pagehide', rememberPosition);
  }, [page]);

  return (
    <>
      <a className="skip-link" href="#main">
        К основному содержимому
      </a>
      <header className="site-header">
        <div className="frame site-header-inner">
          <a className="wordmark" href="/" aria-current={page === 'home' ? 'page' : undefined}>
            antonov
          </a>
          <nav className="desktop-nav" aria-label="Основная навигация">
            <NavigationLinks page={page} active={active} />
          </nav>
          <details
            className="mobile-nav"
            ref={menuRef}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && event.currentTarget.open) {
                event.preventDefault();
                event.currentTarget.open = false;
                event.currentTarget.querySelector('summary')?.focus();
              }
            }}
          >
            <summary>
              Меню <span aria-hidden="true">⌄</span>
            </summary>
            <nav aria-label="Основная навигация">
              <NavigationLinks
                page={page}
                active={active}
                onNavigate={(link) => {
                  const menu = link.closest('details');
                  if (menu) menu.open = false;
                  const hash = new URL(link.href).hash;
                  if (link.pathname === window.location.pathname && hash) {
                    document.getElementById(hash.slice(1))?.focus({ preventScroll: true });
                  }
                }}
              />
            </nav>
          </details>
        </div>
      </header>
      <main id="main" className={page === 'home' ? 'home-main' : 'frame'} tabIndex={-1}>
        {children}
      </main>
      <footer id="contacts" className="site-footer" tabIndex={-1}>
        <div className="frame site-footer-inner">
          <h2>Контакты</h2>
          <ul className="inline-list">
            {profile.contacts.map(({ label, href }) => (
              <li key={href}>
                <a className="arrow-link" href={href}>
                  {label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
}

function NavigationLinks({
  page,
  active,
  onNavigate,
}: {
  page: Props['page'];
  active: string;
  onNavigate?: (link: HTMLAnchorElement) => void;
}) {
  return navigation.map(({ href, label }) => (
    <a
      key={href}
      href={href}
      aria-current={
        active === href
          ? page === 'catalog' && href === catalogPath
            ? 'page'
            : 'location'
          : undefined
      }
      onClick={(event) => onNavigate?.(event.currentTarget)}
    >
      {label}
    </a>
  ));
}
