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
            Privacy Policy
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
            Learn how Virya Events collects, uses, stores and protects your
            information when you visit our website or contact us.
          </p>

          {/* Last Updated */}
          <p className="mt-6 text-sm text-accent/80">
            Last updated: 5 December 2026
          </p>

          {/* Divider */}
          <div className="mt-12 border-b border-white/5" />

          {/* Content */}
         <div className="mt-16 space-y-14">

  <section>
    <h2 className="text-2xl font-semibold">
      1. Introduction
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
  <strong>Effective Date:</strong> 31 July 2026
  <br />
  <strong>Last Updated:</strong> 5 December 2026
</p>

<p className="mt-5 leading-10 text-muted-foreground">
  Virya Events ("we," "our," or "us") values your privacy and is
  committed to protecting your personal information. This Privacy Policy
  explains how we collect, use, disclose, store, and safeguard your
  information when you visit our website, submit an enquiry, or interact
  with our services.
</p>

<p className="mt-5 leading-10 text-muted-foreground">
  We are committed to handling personal data responsibly and in
  accordance with applicable laws, including the Digital Personal Data
  Protection Act, 2023 ("DPDP Act"), where applicable.
</p>

<p className="mt-5 leading-10 text-muted-foreground">
  By using our website or submitting your information, you acknowledge
  that you have read and understood this Privacy Policy.
</p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      2. Information We Collect
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      When you contact us or submit an enquiry, we may collect information
      including:
    </p>

    <ul className="mt-5 list-disc space-y-3 pl-6 leading-9 text-muted-foreground">
      <li>Full Name</li>
      <li>Phone Number</li>
      <li>Email Address</li>
      <li>Event Type</li>
      <li>Event Date</li>
      <li>Guest Count</li>
      <li>Budget</li>
      <li>Venue Details</li>
      <li>Services Requested</li>
      <li>Any additional information you voluntarily provide</li>
    </ul>

    <p className="mt-8 leading-10 text-muted-foreground">
      We may also automatically collect limited technical information,
      including:
    </p>

    <ul className="mt-5 list-disc space-y-3 pl-6 leading-9 text-muted-foreground">
      <li>IP Address</li>
      <li>Browser Type</li>
      <li>Device Information</li>
      <li>Pages Visited</li>
      <li>Referral Source</li>
      <li>Date and Time of Visit</li>
    </ul>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">AI planning, private links and event files</h2>
    <p className="mt-5 leading-10 text-muted-foreground">Our event planning assistant processes the messages and event requirements you provide using an external AI service. We use these details to assist with planning and enquiries. Please avoid entering unnecessary sensitive information. New event inspiration and delivery images are stored privately; authorised staff or recipients of a valid event access link may access relevant files. Earlier uploads may have been stored using public links and are not automatically relocated.</p>
    <p className="mt-5 leading-10 text-muted-foreground">Private event and invitation links can be used by anyone who holds the link until they expire or are revoked. Guest RSVP information is collected for the event organiser. Referral codes and campaign parameters may be associated with enquiries for attribution. New enquiries are stored in our operational database and may also be mirrored to Google Sheets for business reporting.</p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      3. How We Use Your Information
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      We use the information collected to:
    </p>

    <ul className="mt-5 list-disc space-y-3 pl-6 leading-9 text-muted-foreground">
      <li>Respond to your enquiries.</li>
      <li>Prepare quotations and proposals.</li>
      <li>Contact you regarding your event.</li>
      <li>Coordinate event planning and vendor management.</li>
      <li>Improve our website and customer experience.</li>
      <li>Maintain internal business records.</li>
      <li>Comply with applicable legal obligations.</li>
    </ul>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      4. Lead Information
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
  Information submitted through our contact forms, quotation requests,
  WhatsApp links, or AI-powered chatbot may be securely stored in our
  internal lead management systems to facilitate customer communication,
  quotation preparation, event planning, follow-up, and service delivery.
</p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      5. Cookies and Analytics
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Our website may use cookies and similar technologies to:
    </p>

    <ul className="mt-5 list-disc space-y-3 pl-6 leading-9 text-muted-foreground">
      <li>Improve website functionality.</li>
      <li>Understand visitor behaviour.</li>
      <li>Measure website performance.</li>
      <li>Enhance user experience.</li>
    </ul>

    <p className="mt-8 leading-10 text-muted-foreground">
      You may disable cookies through your browser settings; however,
      certain features of the website may not function correctly.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      6. Third-Party Services
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      We may use trusted third-party service providers to help operate our
      website and deliver our services. Depending on the features you use,
      these may include providers for:
    </p>

    <ul className="mt-5 list-disc space-y-3 pl-6 leading-9 text-muted-foreground">
  <li>Website hosting and infrastructure providers.</li>
  <li>AI-powered chatbot services.</li>
  <li>Email delivery providers.</li>
  <li>Cloud-based lead management and storage solutions.</li>
  <li>Analytics and website performance tools (where enabled).</li>
  <li>Communication platforms such as WhatsApp.</li>
</ul>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      7. Information Sharing
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      We do not sell, rent, or trade your personal information.
    </p>

    <p className="mt-5 leading-10 text-muted-foreground">
      We may share information only when necessary:
    </p>

    <ul className="mt-5 list-disc space-y-3 pl-6 leading-9 text-muted-foreground">
      <li>With trusted vendors involved in delivering your event.</li>
      <li>With technology service providers supporting our operations.</li>
      <li>When required by law or governmental authorities.</li>
      <li>To protect our legal rights.</li>
    </ul>

    <p className="mt-8 leading-10 text-muted-foreground">
  We do not sell your personal information to third parties for
  marketing purposes.
</p>

  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      8. Data Security
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      We implement reasonable administrative, technical, and organisational
      measures to safeguard your personal information against unauthorised
      access, alteration, disclosure, or destruction.
    </p>

    <p className="mt-5 leading-10 text-muted-foreground">
      While we strive to protect your information, no method of electronic
      transmission or storage can be guaranteed to be completely secure.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      9. Data Retention
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
  We retain your personal information only for as long as necessary to
  respond to your enquiries, provide our services, maintain business
  records, resolve disputes, comply with legal obligations, and protect
  our legitimate business interests.
</p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      10. Your Rights
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Subject to applicable law, you may request to:
    </p>

    <ul className="mt-5 list-disc space-y-3 pl-6 leading-9 text-muted-foreground">
      <li>Access your personal information.</li>
      <li>Correct inaccurate information.</li>
      <li>Update your information.</li>
      <li>Request deletion of your information where legally permissible.</li>
    </ul>

    <p className="mt-8 leading-10 text-muted-foreground">
      To exercise these rights, please contact us using the details
      provided below.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      11. Children's Privacy
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      Our services are not intended for individuals under the age of 18.
      We do not knowingly collect personal information from children.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      12. Changes to This Privacy Policy
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      We may update this Privacy Policy from time to time. Any changes will
      be reflected by updating the "Last Updated" date at the top of this
      page. We encourage you to review this Privacy Policy periodically.
    </p>
  </section>

  <section>
    <h2 className="text-2xl font-semibold">
      13. Contact Us
    </h2>

    <p className="mt-5 leading-10 text-muted-foreground">
      If you have any questions regarding this Privacy Policy or the
      handling of your personal information, please contact us:
    </p>

    <div className="mt-6 space-y-2 text-muted-foreground leading-9">
  <p><strong>Virya Events</strong></p>

  <p>
    <span className="font-medium text-white">Email:</span>{" "}
    <a
      href="mailto:connect@virya.in"
      className="font-medium !text-white underline underline-offset-4 decoration-white/30 transition-all duration-300 hover:decoration-accent hover:text-accent visited:!text-white"
    >
      connect@virya.in
    </a>
  </p>

  <p>
    <span className="font-medium text-white">Website:</span>{" "}
    <a
      href="https://events.virya.in"
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium !text-white underline underline-offset-4 decoration-white/30 transition-all duration-300 hover:decoration-accent hover:text-accent visited:!text-white"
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