import {
  Cake,
  Building2,
  Home,
  PartyPopper,
  Gem,
  Sparkle,
  GraduationCap,
  Flower2,
  UtensilsCrossed,
  Camera,
  Video,
  Music,
  Disc3,
  Speaker,
  Theater,
  Users,
  MapPin,
  Package,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const services = [
  {
    icon: Cake,
    title: 'Birthday Parties',
    description:
      'Fun-filled birthday celebrations with custom décor, entertainment, catering and seamless coordination.',
  },
  {
    icon: Building2,
    title: 'Corporate Events',
    description:
      'Professional conferences, product launches, team outings and corporate gatherings executed with precision.',
  },
  {
    icon: Home,
    title: 'Housewarming Ceremonies',
    description:
      'Traditional housewarming events thoughtfully planned with décor, catering and guest hospitality.',
  },
  {
    icon: PartyPopper,
    title: 'Private Celebrations',
    description:
      'Personal celebrations designed around your vision, style and the people who matter most.',
  },
  {
    icon: Gem,
    title: 'Engagement Events',
    description:
      'Elegant engagement ceremonies with beautiful décor, photography and memorable guest experiences.',
  },
  {
    icon: Sparkle,
    title: 'Farewell Parties',
    description:
      'Meaningful farewell celebrations planned with creativity, entertainment and flawless coordination.',
  },
  {
    icon: GraduationCap,
    title: 'Freshers Parties',
    description:
      'High-energy college and institutional events with entertainment, staging and complete event management.',
  },
  {
    icon: Flower2,
    title: 'Decoration',
    description:
      'Custom themes, floral décor, balloons, lighting and styling tailored to your celebration.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Catering',
    description:
      'Buffet, live counters and curated menus prepared by trusted catering partners for every occasion.',
  },
  {
    icon: Camera,
    title: 'Photography',
    description:
      'Professional photographers capturing every important moment with creativity and attention to detail.',
  },
  {
    icon: Video,
    title: 'Videography',
    description:
      'Cinematic event films and highlight videos that preserve your celebration for years to come.',
  },
  {
    icon: Music,
    title: 'Entertainment',
    description:
      'Live performers, hosts, artists and engaging entertainment to keep every guest involved.',
  },
  {
    icon: Disc3,
    title: 'DJ',
    description:
      'Experienced DJs with professional sound setups to create the perfect atmosphere for your event.',
  },
  {
    icon: Speaker,
    title: 'Sound & Lighting',
    description:
      'Professional audio systems and dynamic lighting designed for exceptional event experiences.',
  },
  {
    icon: Theater,
    title: 'Stage Setup',
    description:
      'Elegant stage designs, trussing and professional installations built around your event theme.',
  },
  {
    icon: Users,
    title: 'Guest Management',
    description:
      'Invitation support, RSVP coordination and on-site guest assistance for a seamless experience.',
  },
  {
    icon: MapPin,
    title: 'Venue Assistance',
    description:
      'Helping you discover, compare and secure the ideal venue for your celebration or event.',
  },
  {
    icon: Package,
    title: 'Customized Packages',
    description:
      'Flexible event packages tailored to your budget, priorities and celebration requirements.',
  },
]

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative border-b border-border bg-muted/40 pt-20 pb-20 md:pt-24 md:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        

        {/* Signature Service */}

        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="rounded-[2rem] bg-transparent px-8 py-4 text-center md:px-14 md:py-6">
  <p className="text-sm font-semibold uppercase tracking-[0.32em] text-accent/90">
    What We Do
  </p>

  <h3 className="font-heading mt-4 text-balance text-3xl font-semibold leading-tight text-primary md:text-4xl">
    Everything Your Event Needs.
    <br />
    Handled By One Dedicated Team.
  </h3>

  <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground">
    From your first conversation to the final guest, we handle planning, vendor coordination, budgeting and on-site execution—so you can enjoy your celebration while we take care of every detail.
  </p>

  <div className="mt-7 flex flex-wrap justify-center gap-3">
    <span className="rounded-full border border-white/10 bg-card/60 px-5 py-2.5 text-sm font-medium text-primary transition-all duration-300 hover:border-accent/30 hover:bg-accent/10">
  Planning & Coordination
</span>
    <span className="rounded-full border border-white/10 bg-card/60 px-5 py-2.5 text-sm font-medium text-primary transition-all duration-300 hover:border-accent/30 hover:bg-accent/10">
  Vendor Management
</span>
    <span className="rounded-full border border-white/10 bg-card/60 px-5 py-2.5 text-sm font-medium text-primary transition-all duration-300 hover:border-accent/30 hover:bg-accent/10">
  Budget Planning
</span>
    <span className="rounded-full border border-white/10 bg-card/60 px-5 py-2.5 text-sm font-medium text-primary transition-all duration-300 hover:border-accent/30 hover:bg-accent/10">
  On-site Execution
</span>
  </div>

  <a
    href="#contact"
    className="mt-10 inline-flex items-center rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
  >
    Plan Your Event →
  </a>
</div>
          </Reveal>

<div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* Event Services */}

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal
                key={service.title}
                delay={(i % 3) * 90}
                as="article"
               className="group flex h-full items-start gap-5 rounded-3xl border border-white/10 bg-[#141414] backdrop-blur-sm p-8 transition-[transform,box-shadow,border-color,background-color] duration-150 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:border-accent/60 hover:bg-[#181818] hover:shadow-[0_18px_40px_-18px_rgba(59,130,246,0.22)]"
              >
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#1b1b1b] text-white transition-all duration-100 ease-linear group-hover:scale-105 group-hover:border-[#4f8dff]/70 group-hover:bg-[#2157c9]/18 group-hover:shadow-[0_0_18px_rgba(59,130,246,0.35)]">
  <service.icon className="h-7 w-7 transition-transform duration-100 ease-linear group-hover:scale-110" />
</span>

                <div>
                  <h3 className="font-heading text-xl font-semibold text-primary">
  {service.title}
</h3>

                  <p className="mt-2 line-clamp-4 text-sm leading-7 text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            ))}
                    </div>

          {/* Bottom CTA */}

          <Reveal delay={150}>
  <div className="mt-14 rounded-[2rem] border border-white/10 bg-[#141414] px-10 py-8 text-center">
              <h3 className="font-heading text-3xl font-semibold tracking-tight text-primary">
                Let's Build Your Perfect Event
              </h3>

              <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
                Every event is different. Tell us about your celebration and
                we'll recommend the right services, trusted vendors and the
                perfect package based on your requirements and budget.
              </p>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90"
              >
                Plan My Event →
              </a>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}