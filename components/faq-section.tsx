'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

const faqs = [
  {
    question: 'What events do you organize?',
    answer:
      'We plan and manage birthdays, corporate events, housewarming ceremonies, engagements, farewells, freshers parties and a wide range of private celebrations — from intimate gatherings to larger functions.',
  },
  {
  question: 'How much does event management cost?',
  answer:
    'Every event is unique, so pricing depends on factors such as the guest count, venue, services required and overall budget. Once we understand your requirements, we provide a transparent, customized quotation with no hidden charges.',
},
  {
    question: 'Do you provide catering?',
    answer:
      'We coordinate catering through our trusted, vetted culinary partners. We help you choose menus that suit your guests, preferences and budget, and manage the arrangements on your behalf.',
  },
  {
    question: 'How can I request a quotation?',
    answer:
      'Simply share your event details through the contact form, phone or WhatsApp. We will get back to you with a customized proposal and transparent pricing.',
  },
  {
    question: 'How early should I book?',
    answer:
      'We recommend reaching out as early as possible — ideally a few weeks ahead for smaller events and earlier for larger ones. This gives us the best window to secure vendors and venues.',
  },
  {
    question: 'Do you work outside Bengaluru?',
    answer:
      'Our base is Bengaluru and we primarily serve the city and surrounding regions. For events further afield, please get in touch and we will do our best to help.',
  },
]

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="relative border-b border-border bg-muted/40 py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
            Frequently asked
          </p>
          <h2 className="font-heading mt-3 text-balance text-3xl font-semibold text-primary sm:text-4xl">
            Answers before you ask.
          </h2>
        </Reveal>

        <Reveal className="mt-12" delay={80}>
          <div className="divide-y divide-white/8 overflow-hidden rounded-3xl border border-white/8 bg-card shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
            {faqs.map((faq, i) => {
              const isOpen = open === i
              return (
                <div key={faq.question}>
                  <h3>
                    <button
  type="button"
  onClick={() => setOpen(isOpen ? null : i)}
  aria-expanded={isOpen}
  className={cn(
    "relative flex w-full items-center justify-between gap-4 px-8 py-6 text-left transition-all duration-300 hover:bg-muted/50 hover:pl-8",
    isOpen && "bg-muted/30"
  )}
>
  {/* Gold accent */}
  <span
    className={cn(
      "absolute left-0 top-0 h-full w-[2px] bg-accent transition-opacity duration-300",
      isOpen ? "opacity-100" : "opacity-0"
    )}
  />

  <span
    className={cn(
      "font-heading text-base font-medium transition-colors duration-300",
      isOpen ? "text-white" : "text-primary"
    )}
  >
    {faq.question}
  </span>

  <ChevronDown
    className={cn(
      "h-5 w-5 shrink-0 transition-all duration-300",
      isOpen
        ? "rotate-180 text-accent"
        : "text-accent/60"
    )}
  />
</button>
                  </h3>
                  <div
  className={cn(
    "grid transition-all duration-500 ease-out",
    isOpen
      ? "grid-rows-[1fr] opacity-100 translate-y-0"
      : "grid-rows-[0fr] opacity-0 -translate-y-2"
  )}
>
                    <div className="overflow-hidden">
                      <p className="px-8 pb-6 text-[15px] leading-7 text-muted-foreground">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
