import Image from 'next/image'
import {
  UserCheck,
  Network,
  SlidersHorizontal,
  MessageSquareText,
  ShieldCheck,
  ListChecks,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const reasons = [
  {
    icon: UserCheck,
    title: 'One Dedicated Coordinator',
    description: 'A single point of contact from planning to execution.',
  },
  {
    icon: Network,
    title: 'Curated Vendor Network',
    description:
      'Trusted decorators, caterers, photographers and entertainers.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Tailored Event Planning',
    description:
      'Every event designed around your vision, guests and budget.',
  },
  {
    icon: MessageSquareText,
    title: 'Transparent Communication',
    description:
      'Regular updates with complete clarity at every stage.',
  },
  {
    icon: ShieldCheck,
    title: 'Flawless Execution',
    description:
      'Professional coordination so everything runs exactly as planned.',
  },
  {
    icon: ListChecks,
    title: 'End-to-End Management',
    description:
      'Planning, vendors and on-site execution handled by one team.',
  },
]

export function WhySection() {
  return (
   <section
  id="about"
  className="relative border-b border-border bg-background pt-10 pb-20 md:pt-14 md:pb-28"
>
     <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-16 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-8">

        {/* Left Side */}

        <Reveal className="order-2 lg:order-1 flex h-full flex-col justify-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
            Why Virya Events
          </p>

          <h2 className="font-heading mt-3 text-balance text-3xl font-semibold text-primary sm:text-4xl">
            Why Clients Choose Virya Events
          </h2>

          <p className="mt-4 max-w-xl text-pretty leading-8 text-muted-foreground">
            Planning an event shouldn't mean coordinating multiple vendors,
            chasing timelines or worrying about execution. Virya Events brings
            everything together through one dedicated team, giving you a smooth
            experience from planning to the final guest.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2">
            {reasons.map((reason, i) => (
              <Reveal
                key={reason.title}
                delay={i * 70}
                className="group flex items-start gap-4 transition-all duration-150 hover:translate-x-1"
              >
                <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#1b1b1b] text-white transition-all duration-150 group-hover:border-[#4f8dff]/70 group-hover:bg-[#2157c9]/18 group-hover:shadow-[0_0_18px_rgba(59,130,246,0.35)]">
                  <reason.icon className="h-5 w-5 transition-transform duration-150 group-hover:scale-110" />
                </span>

                <div>
                  <h3 className="font-heading text-base font-semibold text-primary">
                    {reason.title}
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

       {/* Right Side */}

<Reveal className="order-1 lg:order-2 self-stretch" delay={120}>

  <div className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#141414] shadow-[0_30px_60px_-30px_rgba(31,42,68,0.4)]">

    {/* Image */}

    <div className="relative flex-1">
      <Image
        src="/images/about-planning.png"
        alt="Elegant event planning materials including a mood board, fabric swatches and floral sketches"
        width={900}
        height={1100}
        sizes="(max-width:1024px) 100vw,45vw"
        className="h-full min-h-[520px] w-full object-cover"
      />
    </div>

    {/* Metrics */}

<div className="grid grid-cols-2 border-t border-white/10">

  <div className="flex h-[92px] flex-col items-center justify-center text-center border-r border-b border-white/10 px-5">
    <h3 className="font-heading text-[20px] font-semibold text-primary">
      One Team
    </h3>

    <p className="mt-0.5 text-xs text-muted-foreground">
      Dedicated Coordinator
    </p>
  </div>

  <div className="flex h-[92px] flex-col items-center justify-center text-center border-b border-white/10 px-5">
    <h3 className="font-heading text-[20px] font-semibold text-primary">
      Planning
    </h3>

    <p className="mt-0.5 text-xs text-muted-foreground">
      End-to-End Management
    </p>
  </div>

  <div className="flex h-[92px] flex-col items-center justify-center text-center border-r border-white/10 px-5">
    <h3 className="font-heading text-[20px] font-semibold text-primary">
      Trusted
    </h3>

    <p className="mt-0.5 text-xs text-muted-foreground">
      Vendor Network
    </p>
  </div>

  <div className="flex h-[92px] flex-col items-center justify-center text-center px-5">
    <h3 className="font-heading text-[20px] font-semibold text-primary">
      Execution
    </h3>

    <p className="mt-0.5 text-xs text-muted-foreground">
      Stress-Free Delivery
    </p>
  </div>

</div>

</div> {/* End Right Card */}

</Reveal>

</div> {/* End Container */}

</section>
  )
}