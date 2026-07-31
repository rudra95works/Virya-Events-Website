import {
  ClipboardCheck,
  Handshake,
  MessagesSquare,
  Workflow,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const pillars = [
  {
    icon: ClipboardCheck,
    title: 'Professional Planning',
    description:
      'Every detail mapped, scheduled and owned — so nothing is left to chance.',
  },
  {
    icon: Handshake,
    title: 'Trusted Vendors',
    description:
      'A carefully vetted network of decorators, caterers and specialists.',
  },
  {
    icon: MessagesSquare,
    title: 'Transparent Communication',
    description:
      'Clear updates and honest pricing at every stage of your event.',
  },
  {
    icon: Workflow,
    title: 'Seamless Execution',
    description:
      'Calm, coordinated delivery on the day, managed end to end.',
  },
]

export function TrustSection() {
  return (
    <section className="relative border-b border-border bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
            What sets use different?
          </p>

          <h2 className="font-heading mt-3 text-balance text-3xl font-semibold tracking-[-0.02em] text-primary sm:text-4xl">
            Clarity, replacing the chaos of planning.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <Reveal
              key={pillar.title}
              delay={60 + i * 60}
              as="article"
              className="group flex h-[285px] cursor-default flex-col rounded-3xl border border-white/[0.08] bg-card p-7 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01] hover:border-[#3b82f6]/40 hover:shadow-[0_24px_55px_-25px_rgba(59,130,246,0.28)]"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-primary transition-all duration-300 group-hover:border-[#3b82f6]/50 group-hover:bg-[#1f2a44] group-hover:text-white">
                <pillar.icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
              </span>

              <h3 className="font-heading mt-6 text-xl font-semibold tracking-[-0.02em] text-primary">
                {pillar.title}
              </h3>

              <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}