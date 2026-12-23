import { jobs } from '../data/personal'
import Section from './Section'
export default function Experience() {
  return <Section id="experience" title="Where I’ve worked."><ol>{jobs.map((j, i) =>
    <li key={j.org} className={`grid gap-4 border-t py-10 md:grid-cols-2 ${i ? 'border-line' : 'border-acid'}`}>
      <div><h3 className={i ? 'text-2xl' : 'text-4xl text-acid md:text-6xl'}>{j.org}</h3><p className="mt-2">{j.role}</p><p className="text-mute">{j.when}</p></div>
      <ul className="list-disc space-y-3 pl-5 text-mute">{j.points.map(p => <li key={p}>{p}</li>)}</ul>
    </li>)}</ol></Section>
}
