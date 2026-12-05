import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { Logo } from '@/components/logo'

const quickLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'Events & Services', href: '/events' },
  { label: 'Packages', href: '/packages' },
  { label: 'Vendor Partnerships', href: '/partners' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  {
    label: 'Refund & Cancellation',
    href: '/refund-and-cancellation',
  },
  { label: 'Disclaimer', href: '/disclaimer' },
]

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-secondary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-12 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[2.1fr_0.9fr_0.9fr] md:gap-x-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <Logo className="h-12 w-12 text-white" />

              <span className="font-heading text-[1.4rem] font-semibold tracking-tight text-white">
                Virya{' '}
                <span className="font-normal text-white/80">
                  Events
                </span>
              </span>
            </div>

            <p className="mt-5 max-w-md text-[15px] leading-7 text-white/75">
              Creating memorable celebrations through thoughtful planning,
              trusted vendor partnerships, and seamless execution across
              Bengaluru.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 text-sm">
              <a
                href="mailto:connect@virya.in"
                className="flex items-center gap-2 text-white/75 transition-all duration-300 hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>connect@virya.in</span>
              </a>

              <a
                href="https://wa.me/919731620695?text=Hi%20Virya%20Events,%20I'm%20interested%20in%20planning%20an%20event."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/75 transition-all duration-300 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>

              <div className="flex items-center gap-2 text-white/75">
                <MapPin className="h-4 w-4" />
                <span>Bengaluru</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-all duration-300 hover:translate-x-1 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Legal
            </h3>

            <ul className="mt-5 space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-all duration-300 hover:translate-x-1 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-5">
          <div className="flex flex-col items-center justify-between gap-2 text-center md:flex-row">
            <p className="text-xs text-white/40">
              © {year} Virya Events. All rights reserved.
            </p>

            <p className="text-xs font-medium tracking-wide text-white/55">
              Every Celebration Deserves to Be Remembered.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}