import { projects } from '../data/projects'
import Section from './Section'
export default function Projects() {
  return <Section id="projects" title="Selected projects.">{projects.filter(p => p.published).map((p, i) =>
    <article key={p.title} className="group mb-20 grid items-center gap-8 md:grid-cols-5">
      <div className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl md:col-span-3 ${i % 2 ? 'bg-panel md:order-2' : 'bg-acid text-bg'}`}>
        {p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="size-full object-cover"/> :
          <span aria-hidden className="p-6 text-center font-display text-5xl font-bold transition-transform duration-500 group-hover:scale-110 md:text-7xl">{p.title}</span>}
      </div>
      <div className="md:col-span-2"><h3 className="text-4xl">{p.title}</h3><p className="my-4 text-mute">{p.summary}</p>
        <p className="mb-6 text-sm">{p.tech.join(', ')}</p>
        <div className="flex flex-wrap gap-3">{p.live && <a className="btn" href={p.live} target="_blank" rel="noreferrer">Live demo</a>}{p.repo && <a className="btn" href={p.repo} target="_blank" rel="noreferrer">GitHub</a>}</div></div>
    </article>)}</Section>
}
