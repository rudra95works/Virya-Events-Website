'use client'

import { useEffect, useState } from 'react'
import { Reveal } from '@/components/reveal'

const steps = [
  {
    number: '01',
    title: 'Tell us about your event.',
    description:
      'Share your occasion, guest count, ideas and budget. We listen closely.',
  },
  {
    number: '02',
    title: 'Receive a customized proposal.',
    description:
      'We return with a tailored plan, curated vendors and transparent pricing.',
  },
  {
    number: '03',
    title: 'Finalize every detail.',
    description:
      'We refine the plan together and lock in every element with you.',
  },
  {
    number: '04',
    title: 'Enjoy your celebration.',
    description:
      'On the day, we manage everything — you simply enjoy the moment.',
  },
]

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const sequence = [0, 1, 2, 3, 4]

    let index = 0

    const interval = setInterval(() => {
      index = (index + 1) % sequence.length
      setActiveStep(sequence[index])
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative border-b border-border bg-primary py-20 text-primary-foreground md:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
            How it works
          </p>

          <h2 className="font-heading mt-3 text-balance text-3xl font-semibold sm:text-4xl">
            Four simple steps to a seamless event.
          </h2>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-6">
          {steps.map((step, i) => {
            const active = activeStep === i
            const allActive = activeStep === 4

            return (
              <Reveal
                key={step.number}
                delay={60 + i * 60}
                as="li"
                className={`group relative transition-all duration-500 ${
                  active || allActive
                    ? '-translate-y-1'
                    : 'translate-y-0'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`font-heading relative text-2xl font-semibold transition-all duration-500 ${
                      active || allActive
                        ? 'text-accent drop-shadow-[0_0_8px_rgba(255,255,255,0.35)]'
                        : 'text-accent/70'
                    }`}
                  >
                    {step.number}
                  </span>

                  <span className="relative h-px flex-1 overflow-hidden rounded-full bg-primary-foreground/15">
                    <span
                      className={`absolute left-0 top-0 h-full bg-accent transition-all duration-700 ${
                        active || allActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </span>
                </div>

                <h3 className="font-heading mt-5 text-lg font-semibold text-black">
  {step.title}
</h3>

                <p
                  className={`mt-2 text-sm leading-relaxed transition-colors duration-500 ${
                    active || allActive
                      ? 'text-primary-foreground/90'
                      : 'text-primary-foreground/65'
                  }`}
                >
                  {step.description}
                </p>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}