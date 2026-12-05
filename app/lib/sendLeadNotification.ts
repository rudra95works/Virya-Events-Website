import { resend } from "./resend";

export async function sendLeadNotification(lead: any) {

  const result = await resend.emails.send({
    from: "Virya Events <connect@virya.in>",
    to: "connect@virya.in",

    subject: `🔔 New Lead - ${lead.eventType || "Virya Events"}`,

    text: ['New Virya Events Lead','Name: '+(lead.name||'-'),'Phone: '+(lead.phone||'-'),'Email: '+(lead.email||'-'),'Event: '+(lead.eventType||'-'),'Date: '+(lead.eventDate||'-'),'Guests: '+(lead.guests||'-'),'Budget: '+(lead.budget||'-'),'Venue: '+(lead.venue||'-'),'Services: '+(Array.isArray(lead.services)?lead.services.join(', '):'-'),'Summary: '+(lead.conversationSummary||'-'),process.env.GOOGLE_SHEET_URL||''].join('\n'),
  }, {idempotencyKey:'events-lead-'+lead.leadId});
  if(result.error) throw new Error('Lead notification failed');
}