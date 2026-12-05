'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { Logo } from '@/components/logo'

const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'Events & Services', href: '/events' },
  { label: 'Packages', href: '/packages' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-white/10 bg-black/95 backdrop-blur-2xl shadow-xl'
          : 'border-b border-transparent bg-black/40',
      )}
    >
      <div
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between px-5 lg:px-8 transition-all duration-500',
          scrolled ? 'h-16 md:h-16' : 'h-16 md:h-20',
        )}
      >
        <a href="/#home" className="flex items-center gap-2.5" aria-label="Virya Events home">
          <Logo
            className={cn(
              'h-8 w-8 transition-colors duration-300',
              scrolled ? 'text-white' : 'text-white',
            )}
          />

          <span
            className={cn(
              'font-heading text-lg font-semibold tracking-tight transition-colors duration-300',
              scrolled ? 'text-white' : 'text-white',
            )}
          >
            Virya{' '}
            <span
              className={cn(
                'font-normal transition-colors duration-300',
                scrolled ? 'text-white/70' : 'text-white/70',
              )}
            >
              Events
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 lg:gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors duration-300',
                scrolled
                  ? 'text-white/90 hover:text-white'
                  : 'text-white/90 hover:text-white',
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="/#contact"
            className={cn(
              buttonVariants(),
              'h-10 rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90',
            )}
          >
            Get Quote
          </a>
        </div>

        <button
          type="button"
          className={cn(
            'inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 md:hidden',
            scrolled ? 'text-white' : 'text-white',
          )}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'overflow-hidden border-t border-border/70 bg-background/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 md:hidden',
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-base font-medium text-primary transition-colors hover:bg-muted"
            >
              {link.label}
            </a>
          ))}

          <a
            href="/#contact"
            onClick={() => setOpen(false)}
            className={cn(
              buttonVariants(),
              'mt-2 h-11 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90',
            )}
          >
            Get Quote
          </a>
        </nav>
      </div>
    </header>
  )
}