import { ArrowDownRight } from "lucide-react";
import { motion } from "motion/react";
import { me } from "../data/personal";
export default function Hero() {
  return (
    <section
      id="home"
      className="wrap flex min-h-svh flex-col justify-center pt-24 pb-12"
    >
      <p className="mb-4 text-acid">Frontend Developer</p>
      <h1 className="text-[clamp(3rem,11vw,9.5rem)] leading-[.92]">
        {["Turning Ideas", "Into Digital", "Experiences."].map((t, i) => (
          <motion.span
            key={t}
            className="block"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12, duration: 0.6 }}
          >
            {t}{" "}
          </motion.span>
        ))}
      </h1>
      <p className="mt-10 max-w-xl text-lg text-mute">
        I’m Ismayil, a Frontend Developer working with React, Angular, and
        TypeScript to build modern, responsive, and meaningful web applications.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a className="btn bg-acid text-bg" href="#projects">
          View My Work <ArrowDownRight size={18} />
        </a>
        <a className="btn" href="#contact">
          Get In Touch
        </a>
        <a className="p-3" href={me.github}>
          GitHub
        </a>
        <a className="p-3" href={me.linkedin}>
          LinkedIn
        </a>
      </div>
    </section>
  );
}
