import { useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import {
  commitMessages,
  profile,
  shellHelp,
  skillGroups,
  projects,
} from '../data';
import { Reveal } from './Reveal';

interface Line {
  id: number;
  cmd?: string;
  text: string;
  kind: 'in' | 'out';
}

let nextId = 1;
const mkLine = (text: string, kind: 'in' | 'out', cmd?: string): Line => ({
  id: nextId++,
  text,
  kind,
  cmd,
});

const pickJoke = () => commitMessages[Math.floor(Math.random() * commitMessages.length)];

const WELCOME: Line[] = [
  mkLine(
    'Type "help" to get started. Yes, this is a real input field. No, it does not connect to a real server. Mostly.',
    'out',
  ),
];

export function Terminal() {
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToEnd = () => {
    requestAnimationFrame(() => {
      const el = bodyRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    });
  };

  const run = (raw: string): Line[] => {
    const cmd = raw.trim();
    const key = cmd.toLowerCase();
    const out: Line[] = [];

    switch (key) {
      case 'help':
        out.push(mkLine(shellHelp, 'out'));
        break;
      case 'about':
        out.push(
          mkLine(
            `${profile.name} — ${profile.role} in ${profile.location}. Probably debugging a JWT right now.`,
            'out',
          ),
        );
        break;
      case 'whoami':
        out.push(mkLine('guest@mohamed-portfolio', 'out'));
        break;
      case 'skills':
        out.push(
          mkLine(
            skillGroups
              .map((g) => `${g.title}: ${g.skills.map((s) => s.name).join(', ')}`)
              .join('\n'),
            'out',
          ),
        );
        break;
      case 'projects':
        out.push(mkLine(projects.map((p) => `• ${p.name}`).join('\n'), 'out'));
        break;
      case 'contact':
        out.push(mkLine(`email: ${profile.email} · phone: ${profile.phone}`, 'out'));
        break;
      case 'joke':
        out.push(mkLine(pickJoke(), 'out'));
        break;
      case 'coffee':
        out.push(mkLine('☕ brewing... backend developers run on this and stack traces.', 'out'));
        break;
      case 'sudo hire-me':
        out.push(mkLine(`opening ${profile.email} ...`, 'out'));
        window.location.href = `mailto:${profile.email}`;
        break;
      case 'clear':
        setLines([]);
        return out;
      case '':
        return out;
      default:
        out.push(mkLine(`command not found: ${cmd} — try "help"`, 'out'));
    }
    return out;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const raw = value.trim();
    if (!raw) return;
    const newLines = [mkLine(raw, 'in', raw), ...run(raw)];
    setLines((prev) => (raw.toLowerCase() === 'clear' ? [] : [...prev, ...newLines]));
    setHistory((h) => [raw, ...h]);
    setHistIdx(-1);
    setValue('');
    scrollToEnd();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      if (next >= 0) {
        setHistIdx(next);
        setValue(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = histIdx - 1;
      if (next < 0) {
        setHistIdx(-1);
        setValue('');
      } else {
        setHistIdx(next);
        setValue(history[next]);
      }
    }
  };

  return (
    <section id="shell" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="section-title">shell — try it</h2>
          <p className="mb-4 font-mono text-xs text-muted">
            a tiny interactive terminal. type <code className="text-accent">help</code> to see what it
            knows.
          </p>

          <div className="overflow-hidden rounded-card border border-line bg-surface shadow-soft">
            <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#e0806f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              <span className="ml-2 font-mono text-xs text-muted">
                guest@mohamed-portfolio: ~
              </span>
            </div>

            <div
              ref={bodyRef}
              className="max-h-72 min-h-[140px] overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed"
              aria-live="polite"
            >
              {lines.map((line) => (
                <p key={line.id} className="mb-1.5 whitespace-pre-wrap break-words">
                  {line.cmd !== undefined && (
                    <span className="text-accent">$ </span>
                  )}
                  <span className={line.kind === 'out' ? 'text-muted' : 'text-text'}>
                    {line.kind === 'in' ? line.cmd : line.text}
                  </span>
                </p>
              ))}
            </div>

            <form onSubmit={submit} className="flex items-center gap-2 border-t border-line px-4 py-3">
              <span className="font-mono text-[13px] text-accent" aria-hidden="true">
                $
              </span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={onKeyDown}
                className="flex-1 bg-transparent font-mono text-[13px] text-text caret-accent outline-none placeholder:text-muted/70"
                placeholder="whoami"
                aria-label="Terminal command input"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                enterKeyHint="send"
              />
              <button type="submit" className="btn h-8 !px-3 !py-1 text-xs" aria-label="Run command">
                ↵
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}