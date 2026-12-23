import { me } from '../data/personal'
export default function Footer() {
  return <footer className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-line py-10"><b className="font-display text-3xl">ISKO</b><p className="text-mute">Built with care in React and TypeScript. © {new Date().getFullYear()} {me.name}</p><a href={me.github}>GitHub</a><a href={me.linkedin}>LinkedIn</a><a href="#home">Back to top</a></footer>
}
