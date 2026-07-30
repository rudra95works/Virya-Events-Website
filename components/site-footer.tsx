import { Logo } from '@/components/logo'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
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

const socials = [
  { label: 'Instagram', href: '#' },
  { label: 'Facebook', href: '#' },
  { label: 'LinkedIn', href: '#' },
]

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-secondary text-primary-foreground">
      <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8">

        <div className="grid grid-cols-1 gap-16 md:grid-cols-[2fr_1fr_1fr] md:gap-x-20">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-10 w-10 text-white" />

              <span className="font-heading text-xl font-semibold tracking-tight text-white">
                Virya{" "}
                <span className="font-normal text-white/80">
                  Events
                </span>
              </span>
            </div>

            <p className="mt-6 max-w-sm text-[15px] leading-7 text-white/80">
              Premium event planning with trusted vendor partnerships and
              seamless execution across Bengaluru.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="inline-flex items-center rounded-full border border-white/10 px-4 py-1.5 text-sm font-medium text-white/85 transition-all duration-300 hover:border-white/30 hover:bg-white/5 hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="pt-4">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 underline-offset-4 transition-all duration-300 hover:text-white hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="pt-4">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Legal
            </h3>

            <ul className="mt-6 space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 underline-offset-4 transition-all duration-300 hover:text-white hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="mt-16 border-t border-accent/20 pt-8">
          <div className="flex flex-col items-center justify-center gap-3 text-center md:flex-row">

            <p className="text-xs tracking-wide text-white/55">
              © {year} Virya Events. All rights reserved.
            </p>

            <span className="hidden h-1 w-1 rounded-full bg-accent/50 md:block" />

            <p className="text-xs tracking-wide text-white/55">
              Every Celebration Deserves to Be Remembered.
            </p>

          </div>
        </div>

      </div>
    </footer>
  )
}