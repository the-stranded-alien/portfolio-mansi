import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { animate, createTimeline, stagger, utils } from 'animejs';
import { useAnime, revealAll, countUp, scrambleTo, splitIn, prefersReduced } from '../lib/motion';
import { useTour } from '../contexts/TourContext';
import { SECTIONS } from '../lib/sections';
import Magnet from '../components/vendor/reactbits/Magnet';
import SpotlightCard from '../components/vendor/reactbits/SpotlightCard';
import Marquee from '../components/Marquee';
import { getAssetPath } from '../utils/paths';
import {
  ArrowRight, Briefcase, Certificate, Degree, Download, Pdf, Rocket, Sparkles, Terminal, User, Check,
} from '../components/icons';

function RotatingWord({ words }) {
  const el = useRef(null);
  useEffect(() => {
    if (!words.length) return undefined;
    let i = 0;
    let stop = () => {};
    const reduce = prefersReduced();
    const id = setInterval(() => {
      i = (i + 1) % words.length;
      stop();
      stop = scrambleTo(el.current, words[i], { duration: 650, reduce });
    }, 2400);
    return () => { clearInterval(id); stop(); };
  }, [words]);
  return (
    <span className="relative inline-block rounded-lg border-[2.5px] border-line bg-amber px-3 py-1 text-[#101510] shadow-[4px_4px_0_var(--shadow-ink)]">
      <span ref={el} className="mono font-bold" aria-live="polite">{words[0]}</span>
    </span>
  );
}

function AgentTerminal({ personal, work }) {
  const lines = [
    ['whoami', personal.name],
    ['role', `${work?.[0]?.position} @ ${work?.[0]?.company}`],
    ['focus', 'HR · Recruitment · Operations'],
    ['experience', 'Hiring, reporting + team support'],
    ['approach', 'People-focused, detail-oriented'],
  ];
  const { introDone } = useTour();
  const root = useAnime(({ root, reduce }) => {
    const outs = root.querySelectorAll('[data-out]');
    const cmds = root.querySelectorAll('[data-cmd]');
    if (reduce || !introDone) {
      cmds.forEach((c) => (c.textContent = c.dataset.text));
      outs.forEach((o) => (o.textContent = o.dataset.text));
      return;
    }
    cmds.forEach((c) => (c.textContent = ''));
    outs.forEach((o) => (o.textContent = ''));
    const tl = createTimeline({ delay: 1100 });
    cmds.forEach((c, i) => {
      const t = { n: 0 };
      tl.add(t, { n: c.dataset.text.length, duration: c.dataset.text.length * 45, ease: 'linear', onUpdate: () => (c.textContent = c.dataset.text.slice(0, Math.round(t.n))) })
        .call(() => (outs[i].textContent = outs[i].dataset.text))
        .add(outs[i], { opacity: [0, 1], x: [-8, 0], duration: 300, ease: 'outQuad' })
        .add({}, { duration: 140 });
    });
  }, [introDone]);

  return (
    <div ref={root} className="card overflow-hidden !p-0" data-reveal="pop" data-delay="600">
      <div className="flex items-center gap-2 border-b-[2.5px] border-line bg-[color-mix(in_srgb,var(--surface)_70%,transparent)] px-4 py-2.5">
        <span className="h-3.5 w-3.5 rounded-full border-2 border-line bg-coral" />
        <span className="h-3.5 w-3.5 rounded-full border-2 border-line bg-amber" />
        <span className="h-3.5 w-3.5 rounded-full border-2 border-line bg-teal" />
        <span className="mono ml-2 flex items-center gap-1.5 text-xs font-bold text-ink-2"><Terminal size={14} /> mansi@portfolio ~ profile</span>
      </div>
      <div className="mono space-y-2 p-4 text-[12px] leading-relaxed sm:space-y-2.5 sm:p-5 sm:text-sm">
        {lines.map(([cmd, out]) => (
          <div key={cmd}>
            <div><span className="font-bold text-magenta-ink">❯</span> <span data-cmd data-text={cmd} className="font-bold" /></div>
            <div data-out data-text={`→ ${out}`} className="pl-4 text-ink-2" />
          </div>
        ))}
        <div><span className="font-bold text-magenta-ink">❯</span> <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-[var(--text-1)]" /></div>
      </div>
    </div>
  );
}

const TOUR_ICONS = { '/about': User, '/work': Briefcase, '/education': Degree, '/skills': Sparkles, '/certifications': Certificate, '/resume': Pdf };

export default function Home({ data }) {
  const { personal, work = [] } = data;
  const { introDone, visited } = useTour();
  const first = useRef(null);
  const last = useRef(null);
  const [lineA, lineB] = personal.name.toUpperCase().split(' ');

  const root = useAnime(({ root, reduce }) => {
    revealAll(root, reduce);
    root.querySelectorAll('[data-count]').forEach((el) => countUp(el, reduce));
    if (!introDone) return;
    splitIn(first.current, { delay: 100, step: 55, reduce });
    splitIn(last.current, { delay: 350, step: 55, reduce });
    if (reduce) return;
    animate(root.querySelectorAll('[data-hero]'), { y: [40, 0], opacity: [0, 1], duration: 1000, delay: stagger(110, { start: 650 }), ease: 'outExpo' });
    animate(root.querySelectorAll('[data-float]'), {
      y: () => utils.random(-26, -12),
      rotate: () => utils.random(-6, 6),
      duration: () => utils.random(2600, 3600),
      loop: true,
      alternate: true,
      ease: 'inOutSine',
    });
    animate(root.querySelectorAll('[data-sticker-in]'), { scale: [0, 1], rotate: [-40, 0], duration: 1100, delay: stagger(120, { start: 1200 }), ease: 'outElastic(1, .55)' });
  }, [introDone]);

  const stats = (personal.stats || []).map((s, i) => ({
    ...s,
    bg: ['var(--violet)', 'var(--amber)', 'var(--teal)', 'var(--magenta)'][i % 4],
    fg: i % 4 === 1 || i % 4 === 2 ? '#101510' : '#fff',
  }));

  return (
    <div ref={root} className="page">
      {/* ── Hero ── */}
      <section className="wrap grid min-h-[100svh] items-center gap-10 pb-12 pt-28 sm:gap-12 sm:pb-16 sm:pt-32 lg:grid-cols-[1.25fr_1fr] lg:pt-28">
        <div className="relative">
          <h1 className="display text-[18vw] uppercase leading-[0.82] sm:text-[clamp(5rem,12vw,8.5rem)] lg:text-[clamp(5rem,8.5vw,8.5rem)]">
            <span ref={first} className="block whitespace-nowrap" style={{ opacity: introDone ? undefined : 0 }}>{lineA}</span>
            <span ref={last} className="block whitespace-nowrap text-magenta" style={{ opacity: introDone ? undefined : 0 }}>{lineB}</span>
          </h1>
          <div data-hero className="mt-5 space-y-1 text-lg font-bold leading-snug tracking-tight sm:mt-6 sm:text-2xl">
            {(personal.titleLines || [personal.title]).map((t, i) => (
              <div key={t} className={i === 0 ? 'text-ink-1' : 'text-ink-3'}>{t}</div>
            ))}
          </div>
          <div data-hero className="mt-5 flex flex-wrap items-center gap-3 text-lg">
            <span className="text-ink-2">Building with</span>
            <RotatingWord words={personal.buzzWords || []} />
          </div>
          <p data-hero className="mt-5 max-w-xl text-base leading-relaxed text-ink-2 sm:mt-6 sm:text-lg">{personal.tagline}.</p>
          <div data-hero className="mt-8 flex flex-wrap gap-4">
            <Magnet padding={50} magnetStrength={4}>
              <Link to="/about" className="btn btn-primary">
                <Rocket size={20} /> Take the tour <ArrowRight size={18} />
              </Link>
            </Magnet>
            <Magnet padding={50} magnetStrength={4}>
              <a href={getAssetPath(data.resume?.pdfUrl || '/Mansi-Roongta-Resume.pdf')} download className="btn btn-glass">
                <Download size={20} /> Résumé
              </a>
            </Magnet>
          </div>
        </div>

        <div className="relative">
          {(personal.stickers || []).map((sticker, i) => (
            <div key={sticker} data-float className={`absolute z-20 hidden sm:block ${['-left-4 -top-10 -rotate-6', '-right-3 top-1/2 rotate-6', '-bottom-8 left-10 -rotate-3'][i % 3]}`}>
              <span data-sticker-in style={{ display: 'inline-flex' }} className={`sticker ${['bg-magenta !text-white', 'bg-amber', 'bg-cyan'][i % 3]}`}>{sticker}</span>
            </div>
          ))}
          <AgentTerminal personal={personal} work={work} />
        </div>
      </section>

      {/* ── Ticker ── */}
      <div className="relative -mx-4 py-6">
        <Marquee items={personal.buzzWords || []} rotate={-2} bg="var(--violet)" color="#fff" />
        <Marquee items={['Human resources', 'IT recruitment', 'HR reporting', 'Candidate experience', 'Team coordination', 'HR operations']} reverse rotate={1.5} className="-mt-3" />
      </div>

      {/* ── Numbers ── */}
      <section className="wrap py-12 sm:py-16" aria-label="By the numbers">
        <p className="eyebrow mb-6" data-reveal="up">A few numbers</p>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4" data-stagger="pop" data-step="90">
          {stats.map((s) => (
            <div key={s.label} className="brutal brutal-hover rounded-[18px] p-4 sm:rounded-[22px] sm:p-7" style={{ background: s.bg, color: s.fg }}>
              <div className="display text-5xl sm:text-7xl" data-count={s.n} data-suffix={s.suffix}>{s.n}{s.suffix}</div>
              <div className="mt-2 text-[13px] font-bold leading-snug sm:mt-3 sm:text-base">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── The tour (bento) ── */}
      <section className="wrap py-12 sm:py-16" aria-labelledby="tour-h">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow" data-reveal="up">A little more about my work</p>
            <h2 id="tour-h" className="display mt-2 text-5xl uppercase sm:text-7xl" data-reveal="up" data-delay="80">Explore</h2>
          </div>
          <p className="max-w-sm text-ink-2" data-reveal="up" data-delay="160">A concise overview of my experience, education, strengths, and credentials.</p>
        </div>
        <div className="grid grid-flow-row-dense auto-rows-[150px] grid-cols-2 gap-4 sm:auto-rows-[190px] sm:gap-5 lg:grid-cols-4" data-stagger="tilt" data-step="80" style={{ perspective: 1200 }}>
          {SECTIONS.slice(1).map((s, i) => {
            const Icon = TOUR_ICONS[s.path];
            const big = i === 0;
            const wide = i === 5;
            return (
              <Link key={s.path} to={s.path} className={`group block ${big ? 'col-span-2 lg:row-span-2' : ''} ${wide ? 'col-span-2' : ''}`}>
                <SpotlightCard
                  theme="light"
                  spotlightColor={s.hex}
                  className="!h-full !rounded-[18px] !p-4 sm:!rounded-[22px] sm:!p-6 border-[2.5px] border-line transition-transform duration-200 group-hover:-translate-x-1 group-hover:-translate-y-1"
                  style={{
                    '--spotlight-card-surface': 'var(--glass-fill)',
                    '--spotlight-card-shadow': '6px 6px 0 var(--shadow-ink)',
                    '--spotlight-card-border': 'transparent',
                    backdropFilter: 'blur(16px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(16px) saturate(180%)',
                  }}
                >
                  <div className="flex h-full flex-col">
                    <div className="flex items-start justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-xl border-[2.5px] border-line text-[#101510] sm:h-14 sm:w-14 sm:rounded-2xl shadow-[3px_3px_0_var(--shadow-ink)] transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110" style={{ background: s.color }}>
                        <Icon size={26} />
                      </span>
                      {visited.has(s.path) ? (
                        <span className="sticker bg-teal !px-1.5 !py-0.5 sm:!px-3 sm:!py-1"><Check size={14} /><span className="hidden sm:inline">seen</span></span>
                      ) : (
                        <span className="mono text-sm font-bold text-ink-3">{s.num}</span>
                      )}
                    </div>
                    <div className="mt-auto">
                      <div className={`display uppercase ${big ? 'text-4xl sm:text-6xl' : wide ? 'text-3xl sm:text-4xl' : 'text-[22px] sm:text-3xl'}`}>{s.name}</div>
                      <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-ink-2 sm:text-base">
                        <span className="truncate">{s.blurb}</span> <ArrowRight size={16} className="hidden shrink-0 transition-transform duration-300 group-hover:translate-x-2 sm:inline-flex" />
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── Bio ── */}
      <section className="wrap py-16">
        <div className="card grid gap-5 p-5 sm:gap-8 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center" data-reveal="up">
          {work[0]?.logo && (
            <img src={getAssetPath(work[0].logo)} alt={`${work[0].company} logo`} className="h-16 w-16 rounded-2xl border-[2.5px] sm:h-24 sm:w-24 border-line bg-white object-contain p-2 shadow-[4px_4px_0_var(--shadow-ink)]" />
          )}
          <div>
            <p className="eyebrow">Right now</p>
            <p className="mt-2 text-[17px] font-semibold leading-relaxed sm:text-2xl">{personal.bio}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
