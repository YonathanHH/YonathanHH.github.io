import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Github, Linkedin, PenTool } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '../lib/cn';

/** Icon links, in the order they have always been in. Not part of the nav list
 *  because they are channels, not pages, and they never carry the page marker. */
const channels = [
  { href: 'https://github.com/YonathanHH', label: 'GitHub', Icon: Github },
  { href: 'https://www.linkedin.com/in/yonathanhary/', label: 'LinkedIn', Icon: Linkedin },
  { href: 'https://medium.com/@yonathanhary1', label: 'Medium Blog', Icon: PenTool },
];

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'Articles', path: '/articles' },
  { name: 'CV', path: '/cv' },
  { name: 'Biography', path: '/biography' },
];

/**
 * The YH monogram, drawn as vector so the two inks are real fills rather than
 * baked into a bitmap: a brushed-steel gradient for the letters, Doom cloak
 * green for the plate band and the rule under the letters, gunmetal for the
 * chamfered shield. Decorative next to the name, so it carries no title.
 */
function Monogram() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* userSpaceOnUse on purpose: objectBoundingBox gradients are degenerate
            on straight strokes (zero width or height), which made the two
            uprights and the crossbar of the H paint nothing at all. */}
        <linearGradient
          id="yh-silver"
          gradientUnits="userSpaceOnUse"
          x1="12"
          y1="15"
          x2="38"
          y2="32"
        >
          <stop offset="0%" stopColor="#f2f2ef" />
          <stop offset="55%" stopColor="#a8a79f" />
          <stop offset="100%" stopColor="#727670" />
        </linearGradient>
      </defs>

      {/* Chamfered shield plate. */}
      <path
        d="M4 6h40l-3 30-17 8-17-8z"
        fill="#132718"
        stroke="#4b4a42"
        strokeWidth="1.25"
      />
      {/* Doom cloak band across the top edge. */}
      <path d="M4 6h40l-0.5 4.5H4.5z" fill="#264112" />

      <g
        fill="none"
        stroke="url(#yh-silver)"
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        {/* Y */}
        <path d="M12.5 16.5l5.5 7v7.5" />
        <path d="M23.5 16.5L18 23.5" />
        {/* H */}
        <path d="M27 16.5v14.5" />
        <path d="M36 16.5v14.5" />
        <path d="M27 23.5h9" />
      </g>

      {/* Cloak green rule under the letters. */}
      <path d="M15 35.5h18" stroke="#264112" strokeWidth="2.4" />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Navigating away should never leave the panel hanging open behind the page.
  useEffect(() => setIsOpen(false), [location.pathname]);

  // Escape closes the panel and returns focus to the control that opened it.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <nav
      className="sticky top-0 w-full border-b border-[var(--color-gunmetal)]/80 bg-[var(--color-latveria)]/85 backdrop-blur-md"
      style={{ zIndex: 'var(--z-sticky)' }}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          {/* Lockup: the mark, then the name in live text.
              The mark is decorative beside the name, so it carries no title and
              the link's accessible name stays exactly "Yonathan Hary". */}
          <Link
            to="/"
            className="-m-2 flex shrink-0 items-center gap-2.5 rounded-[4px] p-2"
          >
            <Monogram />
            <span className="font-display text-[1.0625rem] font-semibold uppercase leading-none tracking-[-0.02em] text-[var(--color-silver-bright)]">
              Yonathan Hary
            </span>
          </Link>

          {/* Desktop. Five items and three channels, one line, always. */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                aria-current={location.pathname === link.path ? 'page' : undefined}
                className="nav-link"
              >
                {link.name}
              </Link>
            ))}

            <div className="ml-3 flex items-center gap-1 border-l border-[var(--color-gunmetal)] pl-3">
              {channels.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="rounded-[4px] p-2 text-[var(--color-steel)] transition-colors duration-200 hover:text-[var(--color-silver-bright)]"
                >
                  <Icon size={18} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          {/* Mobile */}
          <div className="flex items-center md:hidden">
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="-mr-2 rounded-[4px] p-2 text-[var(--color-silver)] transition-colors hover:text-[var(--color-silver-bright)]"
            >
              {isOpen ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="border-b border-[var(--color-gunmetal)] bg-[var(--color-latveria)] md:hidden"
        >
          <div className="mx-auto w-full max-w-7xl px-4 pb-6 pt-2 sm:px-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                aria-current={location.pathname === link.path ? 'page' : undefined}
                className={cn(
                  'block border-l-2 py-3.5 pl-3 font-ui text-lg font-semibold uppercase tracking-[0.08em] transition-colors',
                  location.pathname === link.path
                    ? 'border-[var(--color-doom)] text-[var(--color-silver-bright)]'
                    : 'border-transparent text-[var(--color-steel)] hover:text-[var(--color-silver-bright)]'
                )}
              >
                {link.name}
              </Link>
            ))}

            <div className="mt-5 flex items-center gap-2 border-t border-[var(--color-gunmetal)] pt-4">
              {channels.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="rounded-[4px] p-2.5 text-[var(--color-steel)] transition-colors hover:text-[var(--color-silver-bright)]"
                >
                  <Icon size={20} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
