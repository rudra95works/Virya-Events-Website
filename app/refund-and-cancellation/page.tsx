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
  Refund &amp; Cancellation
</h1>
<p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
  Please review our refund, cancellation, postponement, and payment
  policies before confirming your booking with Virya Events.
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
      1. Policy Overview
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      This Refund & Cancellation Policy outlines the terms governing
      cancellations, refunds, postponements, and booking payments for
      services provided by Virya Events.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      2. Booking Confirmation
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      A booking is confirmed only after the agreed advance payment has
      been received and acknowledged by Virya Events in writing.
      Until then, dates, venues, vendors, and pricing remain subject to
      availability.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      3. Cancellation by the Client
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      If you choose to cancel your booking, cancellation charges may
      apply depending on the stage of planning, vendor commitments,
      purchases already made, and work completed prior to cancellation.
    </p>

    <p className="mt-5 leading-10 text-muted-foreground">
      Any applicable refund will be calculated after deducting expenses,
      vendor payments, administrative costs, and other non-recoverable
      charges incurred by Virya Events.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      4. Refunds
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Approved refunds, where applicable, will be processed using the
      original payment method unless otherwise agreed. Processing times
      may vary depending on banking channels and payment providers.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      5. Event Postponement
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Requests to postpone an event will be considered subject to venue
      availability, vendor availability, and operational feasibility.
      Additional charges may apply where vendors revise their pricing or
      incur rescheduling costs.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      6. Cancellation by Virya Events
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      If Virya Events is unable to provide the agreed services due to
      circumstances within our control, we will work with you to provide
      an appropriate alternative solution or an applicable refund,
      depending on the circumstances.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      7. Force Majeure
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Virya Events shall not be held responsible for delays,
      cancellations, or failure to perform services resulting from
      events beyond our reasonable control, including natural disasters,
      government restrictions, strikes, pandemics, civil disturbances,
      or other force majeure events.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      8. Third-Party Vendors
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Certain services may be delivered by independent third-party
      vendors. Refunds relating to such services may depend upon the
      policies of the respective vendor and any contractual commitments
      already made on your behalf.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      9. Policy Changes
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Virya Events reserves the right to modify this Refund &
      Cancellation Policy at any time. Updated versions will be
      published on this page together with the revised "Last Updated"
      date.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      10. Contact Us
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