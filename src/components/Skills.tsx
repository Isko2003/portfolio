import { skills } from '../data/personal'
import Section from './Section'
export default function Skills() {
  return <Section id="skills" title="What I work with.">{Object.entries(skills).map(([k, v]) =>
    <div key={k} className="grid gap-4 border-t border-line py-6 md:grid-cols-[1fr_3fr]"><h3 className="text-mute">{k}</h3>
      <ul className="flex flex-wrap gap-x-8 gap-y-3 font-display text-2xl">{v.map(s => <li key={s} className="transition-colors hover:text-acid">{s}</li>)}</ul></div>)}</Section>
}
