import { motion } from 'motion/react'
import { Bot } from 'lucide-react'
import { profile } from '../data'

const inner = ['LLM', 'RAG', 'MCP']
const outer = ['FastAPI', 'Next.js', 'Azure AI', 'Bedrock', 'Tools', 'React']

function Orbit({ items, radius, duration, reverse }: { items: string[]; radius: number; duration: number; reverse?: boolean }) {
  const dir = reverse ? 'reverse' : 'normal'
  const counter = reverse ? 'normal' : 'reverse'
  return (
    <div className="absolute inset-0" style={{ animation: `spin-slow ${duration}s linear infinite ${dir}` }}>
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent/30"
        style={{ width: `${radius * 2}%`, height: `${radius * 2}%` }}
      />
      {items.map((label, i) => {
        const a = (i / items.length) * Math.PI * 2 - Math.PI / 2
        return (
          <div
            key={label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + radius * Math.cos(a)}%`, top: `${50 + radius * Math.sin(a)}%` }}
          >
            <div style={{ animation: `spin-slow ${duration}s linear infinite ${counter}` }}>
              <span className="glass block whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-fg shadow-lg shadow-black/10 sm:text-xs">
                {label}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function AgentOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      <Orbit items={inner} radius={22} duration={26} />
      <Orbit items={outer} radius={43} duration={48} reverse />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full bg-accent/30 blur-2xl"
        />
        <div className="relative grid h-24 w-24 place-items-center rounded-full border-2 border-accent bg-bg shadow-[0_0_60px_-10px] shadow-accent sm:h-28 sm:w-28">
          <Bot className="h-9 w-9 text-accent sm:h-10 sm:w-10" />
          <span className="absolute -bottom-3 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
            agent
          </span>
        </div>
      </div>

      <span
        className="animate-float glass absolute -left-2 -top-4 rounded-xl px-3 py-2 font-mono text-[11px] text-accent sm:-left-8 sm:text-xs"
        style={{ ['--r' as string]: '-8deg' }}
      >
        tool_call(search) ✓
      </span>
      <span
        className="animate-float glass absolute -bottom-4 -right-2 rounded-xl px-3 py-2 font-mono text-[11px] text-accent sm:-right-8 sm:text-xs"
        style={{ ['--r' as string]: '6deg', animationDelay: '1.2s' }}
      >
        answer + citations ✦
      </span>
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[100svh] max-w-6xl items-center px-5 pb-16 pt-28 sm:px-8"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-sm text-accent"
          >
            Hi, my name is
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-[min(12vw,5rem)] font-semibold leading-[1.02] tracking-[-0.04em] lg:text-[4.25rem] xl:text-[5rem]"
          >
            {profile.name}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-display text-[min(7.5vw,2.75rem)] font-medium leading-tight tracking-[-0.03em] text-muted"
          >
            Full Stack <span className="text-accent">AI</span> Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
          >
            With <span className="font-semibold text-accent">{profile.experience}</span> {profile.summary}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0"
        >
          <AgentOrbit />
        </motion.div>
      </div>
    </section>
  )
}
