import Section from "./Section";
const ideas = [
  ["Clean and maintainable code", "Code the next person can read and change."],
  [
    "User-centered interfaces",
    "Clear flows, helpful errors and layouts that work on any screen.",
  ],
  ["Continuous learning", "Keep improving through study and real projects."],
  [
    "Practical problem solving",
    "Understand the problem, then pick the simplest solution that holds up.",
  ],
];
const degrees = [
  [
    "Master of Computer Engineering",
    "Azerbaijan Technical University",
    "2026 – Present",
  ],
  [
    "Bachelor of Computer Engineering",
    "Baku Engineering University",
    "2022 – 2026",
  ],
];
export default function Background() {
  return (
    <>
      <Section id="philosophy" title="How I Think About Development.">
        <div className="grid gap-10 md:grid-cols-2">
          {ideas.map(([t, d]) => (
            <div key={t}>
              <h3 className="text-2xl text-acid">{t}</h3>
              <p className="mt-2 text-mute">{d}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section id="education" title="Education.">
        {degrees.map(([d, s, w]) => (
          <div
            key={d}
            className="flex flex-wrap justify-between gap-2 border-t border-line py-6"
          >
            <div>
              <h3 className="text-2xl">{d}</h3>
              <p className="text-mute">{s}</p>
            </div>
            <p>{w}</p>
          </div>
        ))}
      </Section>
    </>
  );
}
