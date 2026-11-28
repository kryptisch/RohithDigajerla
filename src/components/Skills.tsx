import { Award, BrainCircuit, Cloud, GraduationCap, Layers, Server, TestTube2 } from 'lucide-react'
import { certifications, education, skillGroups } from '../data'
import { Reveal, SectionHeader } from './ui'

const icons = { brain: BrainCircuit, server: Server, layers: Layers, cloud: Cloud, test: TestTube2 }

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        index="04"
        eyebrow="Tech I use"
        title={
          <>
            My <span className="text-accent">stack.</span>
          </>
        }
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon]
          return (
            <Reveal key={g.title} delay={i * 0.05} className={i === 0 ? 'md:col-span-2 lg:row-span-2' : ''}>
              <div className="group glass h-full rounded-3xl p-6 transition hover:border-accent/50 sm:p-7">
                <div className="mb-5 flex items-center gap-3">
                  <Icon className="h-6 w-6 text-accent transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-125" />
                  <h3 className="font-display text-xl font-bold">{g.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className={`cursor-default rounded-full border border-line font-medium transition hover:-rotate-3 hover:border-accent hover:bg-accent hover:text-ink ${
                        i === 0 ? 'px-4 py-2 text-base' : 'px-3 py-1.5 text-sm'
                      }`}
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-5 grid gap-5 md:grid-cols-4">
        {certifications.map((c) => (
          <div key={c.name} className="glass flex items-start gap-3 rounded-3xl p-5">
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <div>
              <p className="text-sm font-semibold leading-snug">{c.name}</p>
              <p className="text-xs text-muted">{c.issuer}</p>
            </div>
          </div>
        ))}
        <div className="glass flex items-start gap-3 rounded-3xl p-5">
          <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div>
            <p className="text-sm font-semibold leading-snug">
              {education.degree} · {education.school}
            </p>
            <p className="text-xs text-muted">{education.period}</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
