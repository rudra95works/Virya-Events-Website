'use client'

import { useState, type FormEvent } from 'react'
import {
  Phone,
  Mail,
  MessageCircle,
  Check,
  ArrowRight,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'

const channels = [
  {
    icon: Mail,
    label: 'Email',
    value: 'connect@virya.in',
    description: 'For detailed enquiries and quotations.',
    href: 'mailto:connect@virya.in',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Start a conversation',
    description: 'Fastest way to reach our team.',
    href: 'https://wa.me/919731620695?text=Hi%20Virya%20Events,%20I%27m%20interested%20in%20planning%20an%20event.',
  },
]

const eventTypes = [
  'Birthday Party',
  'Corporate Event',
  'Housewarming',
  'Engagement',
  'Private Celebration',
  'Wedding',
  'Baby Shower',
  'Anniversary',
  'Other',
  'Vendor partnership',
]

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [sending,setSending]=useState(false)
  const [reference,setReference]=useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault()
  if(sending)return
  setSending(true)

  const form = e.currentTarget

  const formData = new FormData(form)

  const payload = {
    name: formData.get('name'),
    phone: formData.get('phone'),
    email: formData.get('email'),
    eventType: formData.get('eventType'),
    eventDetails: formData.get('message'),
    referralCode: new URLSearchParams(window.location.search).get('ref') || '',
    utm_source: new URLSearchParams(window.location.search).get('utm_source') || '',
    utm_campaign: new URLSearchParams(window.location.search).get('utm_campaign') || '',
    utm_medium: new URLSearchParams(window.location.search).get('utm_medium') || '',
  }

  try {
    const response = await fetch('/api/contact-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    const result = await response.json()

    if (!result.success) {
      throw new Error('Failed to save contact request.')
    }

    form.reset()
    setReference(result.leadId || '')
    setSubmitted(true)
  } catch (error) {
    console.error(error)
    alert('Something went wrong. Please try again.')
  } finally {setSending(false)}
}

  return (
    <section
      id="contact"
      className="bg-background pt-20 pb-16 md:pt-24 md:pb-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">

          {/* Left */}
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
              Get in touch
            </p>

            <h2 className="font-heading mt-3 max-w-[440px] text-balance text-4xl font-semibold leading-tight text-primary sm:text-[3.3rem]">
              Let's plan your next event.
            </h2>

            <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">
  Share a few details about your event. We'll understand your
  requirements, discuss the details, and guide you through the next
  steps.
</p>

            <div className="mt-12 space-y-3">
              {channels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={
                    channel.label === 'WhatsApp'
                      ? '_blank'
                      : undefined
                  }
                  rel={
                    channel.label === 'WhatsApp'
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="group flex items-center gap-4 rounded-3xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-white/20 hover:bg-white/[0.03] hover:shadow-[0_24px_50px_-28px_rgba(255,255,255,0.12)]"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.03] text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-white/12 group-hover:text-white">
                    <channel.icon className="h-4.5 w-4.5" />
                  </span>

                  <span className="flex flex-col">
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">
                      {channel.label}
                    </span>

                    <span className="mt-1 font-heading text-lg font-medium text-primary">
                      {channel.value}
                    </span>

                    <span className="mt-1 text-sm text-muted-foreground">
                      {channel.description}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </Reveal>

                    {/* Right */}
          <Reveal delay={120}>
            <div className="rounded-[2rem] border border-border bg-card p-8 shadow-[0_30px_60px_-36px_rgba(31,42,68,0.4)]">
              {submitted ? (
                <div className="flex min-h-[460px] flex-col items-center justify-center px-6 text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Check className="h-8 w-8" />
                  </span>

                  <h3 className="font-heading mt-6 text-2xl font-semibold text-primary">
                    Thank you!
                  </h3>

                  <p className="mt-3 max-w-sm leading-7 text-muted-foreground">
  We've received your inquiry. Our team will review your
  requirements and get in touch within one business day to
  discuss your event.
</p>
{reference && <p className="mt-4 break-all text-xs">Enquiry reference: {reference}</p>}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <h3 className="mb-1 font-heading text-[1.85rem] font-semibold text-primary">
  Tell us about your event
</h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field id="name" label="Full Name">
                      <input
  id="name"
  name="name"
  type="text"
  required
  autoComplete="name"
  className={inputClass}
  placeholder="Your name"
/>
                    </Field>

                    <Field id="phone" label="Phone Number">
                      <input
  id="phone"
  name="phone"
  type="tel"
  required
  autoComplete="tel"
  className={inputClass}
  placeholder="+91 98765 43210"
/>
                    </Field>
                  </div>

                  <Field id="email" label="Email Address">
                    <input
  id="email"
  name="email"
  type="email"
  required
  autoComplete="email"
  className={inputClass}
  placeholder="you@example.com"
/>
                  </Field>

                  <Field id="eventType" label="Event Type">
                    <select
  id="eventType"
  name="eventType"
  required
  className={inputClass}
  defaultValue=""
>
                      <option value="" disabled>
                        Select an event type
                      </option>

                      {eventTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field id="message" label="Tell us about your event">
                    <textarea
  id="message"
  name="message"
  rows={3}
  className={`${inputClass} resize-none`}
  placeholder="Event date, venue (if decided), guest count, budget, preferred services, and anything else you'd like us to know."
/>
                  </Field>

                  <Button
                    type="submit"
                    disabled={sending}
                    size="lg"
                    className="group h-12 w-full rounded-full bg-primary text-base font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_12px_30px_-14px_rgba(255,255,255,0.25)]"
                  >
                    {sending ? 'Sending…' : 'Send Request'}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>

                  <p className="text-center text-sm leading-5 text-muted-foreground">
                    Your details are used to respond to your enquiry. See our <a href="/privacy-policy" className="underline">Privacy Policy</a>.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const inputClass =
  'w-full rounded-2xl border border-border bg-background px-5 py-3 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/20'

function Field({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground"
      >
        {label}
      </label>

      {children}
    </div>
  )
}