import PageHeader from '../components/PageHeader';
import { useAnime, revealAll } from '../lib/motion';
import { Certificate, Sparkles } from '../components/icons';

export default function Credentials({ data }) {
  const root = useAnime(({ root, reduce }) => revealAll(root, reduce));

  return (
    <div ref={root} className="page">
      <PageHeader title="Credentials" lede="Selected certifications and recognition." />
      <section className="wrap grid gap-10 pb-14 lg:grid-cols-2">
        <div>
          <h2 className="eyebrow mb-4 flex items-center gap-2"><Certificate size={17} /> Certifications</h2>
          <ul className="space-y-4">
            {data.certifications?.map((item) => (
              <li key={item.id} className="card flex items-start gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-line bg-teal text-white"><Certificate size={21} /></span>
                <div>
                  <h3 className="font-extrabold leading-snug">{item.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-accent-ink">{item.institute}</p>
                  {item.date && <p className="mono mt-2 text-xs text-ink-3">{item.date}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-4 flex items-center gap-2"><Sparkles size={17} /> Recognition</h2>
          <ul className="space-y-4">
            {data.recognition?.map((item) => (
              <li key={item.title} className="card p-5">
                <h3 className="font-extrabold leading-snug">{item.title}</h3>
                <p className="mt-1 text-sm font-semibold text-accent-ink">{item.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
