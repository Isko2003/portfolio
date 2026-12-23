import { motion } from 'motion/react'
import type { ReactNode } from 'react'
export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="wrap border-t border-line py-20 md:py-32">
    <h2 className="mb-12 max-w-3xl text-4xl md:text-6xl">{title}</h2><motion.div initial={{ y: 24 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: .5 }}>{children}</motion.div>
  </section>
}
