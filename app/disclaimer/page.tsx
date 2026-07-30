import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />

      <main className="min-h-screen bg-background text-primary pt-20">
        <div className="mx-auto max-w-5xl px-6 pt-36 pb-24">

          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          {/* Category */}
          <p className="mt-8 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Legal
          </p>

          {/* Title */}
          <h1 className="mt-4 font-heading text-5xl font-semibold tracking-tight sm:text-6xl">
  Disclaimer
</h1>

<p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
  This Disclaimer explains the limitations of the information, quotations,
  and services provided through the Virya Events website.
</p>

<p className="mt-6 text-sm text-accent/80">
  Last updated: 31 July 2026
</p>

          {/* Divider */}
          <div className="mt-12 border-b border-white/5" />

          {/* Content */}
     <div className="mt-16 space-y-14">

  <section>
    <h2 className="text-2xl font-semibold">
      1. General Information
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      The information provided on the Virya Events website is for general
      informational purposes only. While we strive to keep all information
      accurate and up to date, we make no representations or warranties,
      express or implied, regarding the completeness, accuracy,
      reliability, suitability, or availability of any information,
      services, or content published on this website.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      2. Quotations & Pricing
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Prices, packages, and quotations displayed on this website are
      indicative only and may vary depending on guest count, venue,
      location, event date, vendor availability, customization
      requirements, taxes, and other project-specific factors.
    </p>

    <p className="mt-5 leading-10 text-muted-foreground">
      A final quotation will be provided after understanding your specific
      event requirements.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      3. Vendor Services
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Certain services are delivered by independent third-party vendors.
      While Virya Events carefully selects and coordinates with its vendor
      partners, we cannot guarantee the performance or availability of
      every third-party service under all circumstances.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      4. Website Availability
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      We do not guarantee that this website will always be available,
      uninterrupted, secure, or free from technical errors or viruses.
      Access to the website may be suspended temporarily for maintenance,
      updates, or unforeseen circumstances.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      5. External Links
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Our website may contain links to third-party websites for your
      convenience. Virya Events does not endorse or accept responsibility
      for the content, privacy practices, or availability of any external
      websites.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      6. Limitation of Liability
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      To the fullest extent permitted by applicable law, Virya Events
      shall not be liable for any direct, indirect, incidental,
      consequential, or special damages arising from the use of this
      website or reliance on any information provided herein.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      7. Changes to This Disclaimer
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      We reserve the right to modify this Disclaimer at any time without
      prior notice. Any updates will be reflected by revising the
      "Last Updated" date on this page.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      8. Contact Us
    </h2>

    <div className="mt-6 space-y-2 text-muted-foreground leading-9">
      <p><strong>Virya Events</strong></p>

      <p>
        Email:{" "}
        <a
          href="mailto:connect@virya.in"
          className="font-medium text-white/80 underline underline-offset-4 transition-colors duration-300 hover:text-accent"
        >
          connect@virya.in
        </a>
      </p>

      <p>
        Website:{" "}
        <a
          href="https://events.virya.in"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-white/80 underline underline-offset-4 transition-colors duration-300 hover:text-accent"
        >
          events.virya.in
        </a>
      </p>
    </div>
  </section>

</div>


        </div>
      </main>

      <SiteFooter />
    </>
  )
}