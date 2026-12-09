import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MessageCircle, Send, X, ArrowUpRight, Sparkles, RotateCcw } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { askAssistant, warmAssistant } from '../lib/assistant';
import { scrollToDoomsday, setDoomsdayUnlocked } from '../lib/doomsday';
import './PortfolioChatbot.css';

type Message = {
  id: string;
  role: 'user' | 'bot';
  text: string;
  route?: string;
  routeLabel?: string;
  /** Marks the Doom takeover reply, which carries its own action chips. */
  doom?: boolean;
};

/**
 * The panel speaks the visitor's browser language. Answers follow the language
 * of the question itself (see askAssistant), so an Indonesian question asked
 * from an English browser still comes back in Indonesian.
 */
const COPY = {
  en: {
    panelLabel: 'Portfolio chatbot',
    title: 'Ask Yonathan',
    subtitle: 'Explore projects, background, articles, and CV.',
    welcome: 'Hi, I can help you explore Yonathan’s background, projects, articles, skills, and CV.',
    reset: 'Reset conversation',
    close: 'Close chatbot',
    thinking: 'Thinking',
    suggestions: 'Suggested prompts',
    placeholder: 'Ask about projects, skills, or experience...',
    inputLabel: "Ask about Yonathan's portfolio",
    send: 'Send message',
    toggle: 'Toggle portfolio chatbot',
    ask: 'Ask',
    prompts: [
      'Tell me about Yonathan',
      'Show energy projects',
      'What machine learning projects are here?',
      'How can I view the CV?',
    ],
  },
  id: {
    panelLabel: 'Chatbot portofolio',
    title: 'Tanya Yonathan',
    subtitle: 'Jelajahi proyek, latar belakang, artikel, dan CV.',
    welcome:
      'Halo, saya bisa membantu Anda menjelajahi latar belakang, proyek, artikel, keterampilan, dan CV Yonathan.',
    reset: 'Mulai ulang percakapan',
    close: 'Tutup chat',
    thinking: 'Sedang menyusun jawaban',
    suggestions: 'Contoh pertanyaan',
    placeholder: 'Tanyakan tentang proyek, keterampilan, atau pengalaman...',
    inputLabel: 'Tanyakan tentang portofolio Yonathan',
    send: 'Kirim pesan',
    toggle: 'Buka atau tutup chatbot portofolio',
    ask: 'Tanya',
    prompts: [
      'Ceritakan tentang Yonathan',
      'Tampilkan proyek energi',
      'Proyek machine learning apa saja?',
      'Bagaimana cara melihat CV?',
    ],
  },
};

type Locale = keyof typeof COPY;

function browserLocale(): Locale {
  if (typeof navigator === 'undefined') return 'en';
  return navigator.language.toLowerCase().startsWith('id') ? 'id' : 'en';
}

function makeWelcome(locale: Locale): Message {
  return { id: 'welcome', role: 'bot', text: COPY[locale].welcome };
}

/** Long enough to read as a reply rather than a lookup, short enough not to
 *  make the visitor wait for a search that already finished. */
const THINKING_MS = 260;

/* --------------------------------------------------------------------------
   A Doom easter egg, hidden inside the composer.

   The asset lives in public/image, like every other project image, and is
   referenced from the site root. GitHub Pages serves the portfolio at the
   domain root and the routes live behind a hash, so this path resolves to the
   same file on the dev server and in the deployed build.
   ------------------------------------------------------------------------ */
const DOOM_IMAGE = '/image/doom.png';

/** The overlay runs for this long, then unmounts and leaves nothing behind. */
const DOOM_ANIMATION_MS = 1600;

const DOOM_REPLY =
  "You dare summon Doom within Yonathan's domain? Very well. While lesser minds guess at the surface, Yonathan models the geothermal subsurface and commands machine learning systems with Latverian precision. Inspect his Projects archive if you seek proof of competence.";

/** Whole words only, so "kingdom" or "doomsday-ish" prose is not a summon. */
const DOOM_KEYWORD =
  /(?:^|\s)(?:doom|doomsday|latveria|victor\s+von\s+doom|doctor\s+doom|dr\s+doom)(?=\s|$)/;

function isDoomSummons(text: string): boolean {
  return DOOM_KEYWORD.test(text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim());
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * doom.png is decorative here, and its absence must not break anything: if the
 * file cannot load, the image removes itself and the themed panel remains.
 */
function DoomImage({ className }: { className: string }) {
  const [broken, setBroken] = useState(false);
  if (broken) return null;

  return (
    <img
      className={className}
      src={DOOM_IMAGE}
      alt=""
      aria-hidden="true"
      loading="eager"
      decoding="async"
      onError={() => setBroken(true)}
    />
  );
}

/**
 * The 1.6s takeover: a Latverian vignette, a metallic scanline sweep, and Doom
 * rising in the centre. It is pointer-events: none, portals to the body so the
 * widget's stacking context cannot clip it, and unmounts itself on a timer so
 * no overlay is left over the page.
 */
function DoomSequence({ onDone }: { onDone: () => void }) {
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const timer = window.setTimeout(() => done.current(), DOOM_ANIMATION_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return createPortal(
    <div className="portfolio-chatbot__doom-overlay" aria-hidden="true">
      <div className="portfolio-chatbot__doom-scanline" />
      <DoomImage className="portfolio-chatbot__doom-figure" />
    </div>,
    document.body,
  );
}

// Answers link out to repositories, LinkedIn, and email; those should not
// replace the page the visitor is reading.
const markdownComponents = {
  a: ({ node: _node, ...props }: { node?: unknown } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a {...props} target="_blank" rel="noreferrer" />
  ),
};

export default function PortfolioChatbot() {
  const navigate = useNavigate();
  const location = useLocation();

  const locale = useMemo(browserLocale, []);
  const copy = COPY[locale];

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>(() => [makeWelcome(locale)]);
  const [isThinking, setIsThinking] = useState(false);
  const [isDoom, setIsDoom] = useState(false);
  // 0 means no overlay; each summon increments it, which remounts the sequence.
  const [doomFlash, setDoomFlash] = useState(0);

  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const messagesRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    } else {
      toggleButtonRef.current?.focus();
    }
  }, [isOpen]);

  // The input is disabled while the reply is composed, which drops focus.
  // Take it back so a visitor can keep typing without reaching for the mouse.
  useEffect(() => {
    if (isOpen && !isThinking) inputRef.current?.focus();
  }, [isOpen, isThinking]);

  useEffect(() => {
    messagesRef.current?.scrollTo({
      top: messagesRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, isThinking]);

  // Build the search index as soon as the panel opens, so the first question
  // is answered from a warm index rather than paying to build one.
  useEffect(() => {
    if (isOpen) warmAssistant();
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Drop a pending reply when the component goes away.
  useEffect(() => () => {
    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
  }, []);

  const appendMessage = useCallback((message: Message) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  const respond = useCallback(
    (query: string) => {
      const trimmed = query.trim();
      if (!trimmed || isThinking) return;

      appendMessage({ id: makeId('user'), role: 'user', text: trimmed });
      setInput('');
      setIsOpen(true);

      // The easter egg answers here, before the knowledge base is consulted, so
      // no lookup or reply timer ever runs for a summon.
      if (isDoomSummons(trimmed)) {
        if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
        setIsThinking(false);
        setIsDoom(true);

        // Unlock first so the band is mounted by the time the entrance ends and
        // the scroll runs. The flag keeps it there for the rest of the session.
        setDoomsdayUnlocked(true);

        if (prefersReducedMotion()) {
          // No entrance to wait for, so jump straight to the band.
          scrollToDoomsday();
        } else {
          setDoomFlash((flash) => flash + 1);
        }

        appendMessage({ id: makeId('bot'), role: 'bot', text: DOOM_REPLY, doom: true });
        return;
      }

      setIsThinking(true);

      // The answer is already in hand; the pause is only so the reply does not
      // land in the same frame as the question.
      const reply = askAssistant(trimmed);

      replyTimerRef.current = window.setTimeout(() => {
        setIsThinking(false);
        appendMessage({
          id: makeId('bot'),
          role: 'bot',
          text: reply.text,
          route: reply.route,
          routeLabel: reply.routeLabel,
        });
      }, THINKING_MS);
    },
    [appendMessage, isThinking],
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    respond(input);
  };

  const handleNavigate = (route?: string) => {
    if (!route) return;
    navigate(route);
    setIsOpen(false);
  };

  const resetConversation = () => {
    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    setIsThinking(false);
    setMessages([makeWelcome(locale)]);
    setInput('');
    inputRef.current?.focus();
  };

  // Releases the takeover: normal theme, normal transcript, no overlay.
  const restoreStandard = () => {
    setIsDoom(false);
    setDoomFlash(0);
    resetConversation();
  };

  const inspectProjects = () => {
    restoreStandard();
    handleNavigate('/projects');
  };

  // The band lives on the landing page, so come back to it first if the visitor
  // is elsewhere. scrollToDoomsday waits for the section to mount.
  const jumpToCountdown = () => {
    setDoomsdayUnlocked(true);
    setIsOpen(false);
    if (location.pathname !== '/') navigate('/');
    scrollToDoomsday();
  };

  return (
    <div className="portfolio-chatbot">
      {isOpen && (
        <section
          ref={panelRef}
          id="portfolio-chatbot-panel"
          className={`portfolio-chatbot__panel${isDoom ? ' portfolio-chatbot__panel--doom' : ''}`}
          role="dialog"
          aria-modal="false"
          aria-labelledby="portfolio-chatbot-title"
          aria-describedby="portfolio-chatbot-subtitle"
          aria-label={copy.panelLabel}
        >
          <header className="portfolio-chatbot__header">
            {isDoom ? (
              <div className="portfolio-chatbot__doom-head">
                <span className="portfolio-chatbot__doom-avatar">
                  <DoomImage className="portfolio-chatbot__doom-avatar-image" />
                </span>
                <div>
                  <h2 id="portfolio-chatbot-title" className="portfolio-chatbot__title">
                    DOOM // LATVERIAN ARCHIVE
                  </h2>
                  <p id="portfolio-chatbot-subtitle" className="portfolio-chatbot__subtitle">
                    Telemetry seized. The archive answers to Doom.
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <h2 id="portfolio-chatbot-title" className="portfolio-chatbot__title">
                  {copy.title}
                </h2>
                <p id="portfolio-chatbot-subtitle" className="portfolio-chatbot__subtitle">
                  {copy.subtitle}
                </p>
              </div>
            )}

            <div className="flex items-center gap-1">
              {isDoom ? (
                <button
                  type="button"
                  className="portfolio-chatbot__doom-reset"
                  onClick={restoreStandard}
                >
                  [Reset]
                </button>
              ) : (
                <button
                  type="button"
                  className="portfolio-chatbot__icon-button"
                  aria-label={copy.reset}
                  onClick={resetConversation}
                >
                  <RotateCcw size={17} />
                </button>
              )}
              <button
                type="button"
                className="portfolio-chatbot__icon-button"
                aria-label={copy.close}
                onClick={() => setIsOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
          </header>

          <div
            ref={messagesRef}
            className="portfolio-chatbot__messages"
            aria-live="polite"
            aria-atomic="false"
            aria-busy={isThinking}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`portfolio-chatbot__message ${
                  message.role === 'bot'
                    ? 'portfolio-chatbot__message--bot'
                    : 'portfolio-chatbot__message--user'
                }`}
              >
                {message.role === 'bot' ? (
                  <div className="portfolio-chatbot__markdown">
                    <ReactMarkdown components={markdownComponents}>{message.text}</ReactMarkdown>
                  </div>
                ) : (
                  <div>{message.text}</div>
                )}

                {message.doom && (
                  <div className="portfolio-chatbot__doom-actions">
                    <button
                      type="button"
                      className="portfolio-chatbot__doom-action"
                      onClick={inspectProjects}
                    >
                      {'Inspect Projects ->'}
                    </button>
                    <button
                      type="button"
                      className="portfolio-chatbot__doom-action"
                      onClick={jumpToCountdown}
                    >
                      {'Jump to Countdown ->'}
                    </button>
                    <button
                      type="button"
                      className="portfolio-chatbot__doom-action"
                      onClick={restoreStandard}
                    >
                      Restore Standard Terminal
                    </button>
                  </div>
                )}

                {message.role === 'bot' && message.route && message.routeLabel && (
                  <button
                    type="button"
                    className="portfolio-chatbot__link"
                    onClick={() => handleNavigate(message.route)}
                  >
                    {message.routeLabel}
                    <ArrowUpRight size={15} />
                  </button>
                )}
              </div>
            ))}

            {isThinking && (
              <div className="portfolio-chatbot__message portfolio-chatbot__message--bot">
                <span className="portfolio-chatbot__typing" role="status" aria-label={copy.thinking}>
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            )}
          </div>

          {/* The takeover replaces the suggested prompts with its own chips. */}
          {!isDoom && (
            <div className="portfolio-chatbot__suggestions" aria-label={copy.suggestions}>
              {copy.prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="portfolio-chatbot__chip"
                  onClick={() => respond(prompt)}
                  disabled={isThinking}
                >
                  <Sparkles size={14} />
                  <span>{prompt}</span>
                </button>
              ))}
            </div>
          )}

          <form className="portfolio-chatbot__form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              className="portfolio-chatbot__input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.placeholder}
              aria-label={copy.inputLabel}
              disabled={isThinking}
            />
            <button
              type="submit"
              className="portfolio-chatbot__send"
              aria-label={copy.send}
              disabled={!input.trim() || isThinking}
            >
              <Send size={18} />
            </button>
          </form>
        </section>
      )}

      {doomFlash > 0 && (
        <DoomSequence
          key={doomFlash}
          onDone={() => {
            setDoomFlash(0);
            scrollToDoomsday();
          }}
        />
      )}

      <button
        ref={toggleButtonRef}
        type="button"
        className="portfolio-chatbot__toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="portfolio-chatbot-panel"
        aria-label={copy.toggle}
      >
        <MessageCircle size={20} />
        <span className="portfolio-chatbot__toggle-label">{copy.ask}</span>
      </button>
    </div>
  );
}
