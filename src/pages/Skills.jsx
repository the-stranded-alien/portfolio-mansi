import { useMemo } from 'react';
import PageHeader from '../components/PageHeader';
import { useAnime, revealAll } from '../lib/motion';
import { Brain, Briefcase, Calendar, Chart, Sparkles, User } from '../components/icons';

const META = {
  'HR & Recruitment': { Icon: User, color: 'var(--violet)', fg: '#fff' },
  'HR Operations & Payroll': { Icon: Calendar, color: 'var(--amber)', fg: '#101510' },
  'HR Analytics & Systems': { Icon: Chart, color: 'var(--teal)', fg: '#fff' },
  'Sourcing & Selection': { Icon: Briefcase, color: 'var(--coral)', fg: '#101510' },
  'People & Team Coordination': { Icon: Sparkles, color: 'var(--magenta)', fg: '#fff' },
  'AI in HR Workflows': { Icon: Brain, color: 'var(--cyan)', fg: '#101510' },
};

export default function Skills({ data }) {
  const cats = useMemo(() => Object.entries(data.skills || {}), [data.skills]);
  const total = cats.reduce((count, [, items]) => count + items.length, 0);
  const root = useAnime(({ root, reduce }) => revealAll(root, reduce));

  return (
    <div ref={root} className="page">
      <PageHeader title="Skills" lede="Core HR, recruitment, operations, and people coordination strengths." />
      <section className="wrap pb-12">
        <div className="mb-6 flex items-center gap-3">
          <Briefcase size={20} className="text-accent-ink" />
          <p className="eyebrow">{total} strengths across {cats.length} areas</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2" data-stagger="up" data-step="80">
          {cats.map(([name, items]) => {
            const m = META[name] || { Icon: Sparkles, color: 'var(--amber)', fg: '#101510' };
            return (
              <article key={name} className="card p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border-[2.5px] border-line shadow-[3px_3px_0_var(--shadow-ink)]" style={{ background: m.color, color: m.fg }}>
                    <m.Icon size={22} />
                  </span>
                  <div>
                    <h2 className="text-lg font-extrabold tracking-tight">{name}</h2>
                    <p className="mono text-xs font-bold text-ink-3">{items.length} areas</p>
                  </div>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {items.map((item) => <li key={item} className="chip">{item}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
