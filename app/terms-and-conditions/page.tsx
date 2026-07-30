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
  Terms &amp; Conditions
</h1>

<p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
  Please read these Terms &amp; Conditions carefully before using the
  Virya Events website or requesting our event planning and management
  services.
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
      1. Acceptance of Terms
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      By accessing or using the Virya Events website, submitting an enquiry,
      requesting a quotation, or engaging our services, you agree to be
      bound by these Terms & Conditions. If you do not agree with these
      Terms, please do not use our website or services.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      2. Our Services
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Virya Events provides event planning, event management, vendor
      coordination, event consultation, and related services. The scope of
      services for each event shall be governed by the quotation, proposal,
      or agreement provided to the client.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      3. Quotations & Pricing
    </h2>

    <ul className="mt-5 list-disc space-y-3 pl-6 leading-9 text-muted-foreground">
      <li>All quotations are estimates unless confirmed in writing.</li>
      <li>Pricing may vary based on guest count, venue, vendors, dates, and client requirements.</li>
      <li>Quotations remain valid only for the period specified in the quotation.</li>
      <li>Additional services requested after confirmation may result in additional charges.</li>
    </ul>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      4. Bookings
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      A booking is considered confirmed only after the required advance
      payment has been received and confirmed by Virya Events in writing.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      5. Client Responsibilities
    </h2>

    <ul className="mt-5 list-disc space-y-3 pl-6 leading-9 text-muted-foreground">
      <li>Provide accurate event information.</li>
      <li>Make payments within agreed timelines.</li>
      <li>Obtain any required venue permissions where applicable.</li>
      <li>Review quotations and agreements carefully before confirmation.</li>
    </ul>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      6. Intellectual Property
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      All content on this website, including text, graphics, logos,
      photographs, branding, and design elements, is the property of Virya
      Events unless otherwise stated and may not be reproduced or used
      without prior written permission.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      7. Limitation of Liability
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Virya Events shall not be liable for delays, cancellations, or losses
      arising from circumstances beyond our reasonable control, including
      weather conditions, government restrictions, vendor failures, or
      force majeure events.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      8. Third-Party Vendors
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Certain services may be provided by independent third-party vendors.
      While we carefully select our partners, Virya Events is not
      responsible for the independent actions or omissions of third-party
      vendors beyond the scope of our agreed responsibilities.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      9. Website Usage
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      You agree not to misuse this website, attempt unauthorised access,
      interfere with its operation, or use it for unlawful purposes.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      10. Changes to These Terms
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Virya Events may revise these Terms & Conditions at any time. Updated
      versions will be published on this page with a revised "Last Updated"
      date.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      11. Governing Law
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      These Terms & Conditions shall be governed by and interpreted in
      accordance with the laws of India. Any disputes shall be subject to
      the exclusive jurisdiction of the competent courts in Bengaluru,
      Karnataka.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      12. Contact Us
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