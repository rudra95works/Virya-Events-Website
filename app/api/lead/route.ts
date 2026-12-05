import { NextResponse } from "next/server";
import { google } from "googleapis";
import { sendLeadNotification } from "@/app/lib/sendLeadNotification";
import { guard, body, contact, clean, newId, requireLead, bindLead, saveLead, failure, RequestError, rpc } from "@/app/lib/events-security";

export async function POST(req: Request) {
  try {
    await guard(req,'lead',100);
    const input = await body(req);
    const leadId = input.leadId ? requireLead(req,input.leadId) : newId();
    const details = contact(input);
    const lead = {...details,leadId,eventType:clean(input.eventType,100),eventDate:clean(input.eventDate,100),guests:clean(input.guests,100),budget:clean(input.budget,100),venue:clean(input.venue,200),services:Array.isArray(input.services)?input.services.slice(0,20).map(x=>clean(x,100)).filter(Boolean):[],requirements:clean(input.requirements,5000),conversationSummary:clean(input.conversationSummary,3000),conversation:Array.isArray(input.conversation)?input.conversation.slice(-20).map(x=>({role:x?.role==='assistant'?'assistant':'user',content:clean(x?.content,2000)})):[]};
    const uploadedImages = Array.isArray(input.uploadedImages) ? input.uploadedImages.slice(0,3).filter(x=>typeof x?.url==='string' && (()=>{try{const u=new URL(x.url);return u.protocol==='https:' && u.hostname.endsWith('.private.blob.vercel-storage.com') && u.pathname.startsWith('/event-images/'+leadId+'/') && /^\/event-images\/[0-9a-f-]{36}\/[0-9a-f-]{36}\.(jpg|png|webp)$/.test(u.pathname)}catch{return false}})()).map(x=>({url:x.url as string})) : [];
    await saveLead(leadId,'chatbot',{...lead,...(uploadedImages.length?{uploadedImages}: {})});
    try {

    const auth = new google.auth.GoogleAuth({
      credentials: {
        project_id: process.env.GOOGLE_PROJECT_ID,
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      },
      scopes: [
        "https://www.googleapis.com/auth/spreadsheets",
      ],
    });

    const sheets = google.sheets({
      version: "v4",
      auth,
    });

    const spreadsheetId = process.env.GOOGLE_SHEET_ID!;
    const sheetName = "Sheet1";

    // Read all existing rows
    const existing =
      await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: `${sheetName}!A:V`,
      });

    const rows = existing.data.values ?? [];

    // Skip header row
    let existingRowIndex = -1;

    for (let i = 1; i < rows.length; i++) {
      if (rows[i][0] === lead.leadId) {
        existingRowIndex = i + 1; // Google Sheets rows start at 1
        break;
      }
    }

    const now = new Date().toLocaleString();
    const guidedFlowComplete =
  !!lead.eventType &&
  !!lead.eventDate &&
  !!lead.guests &&
  !!lead.budget &&
  !!lead.venue &&
  Array.isArray(lead.services) &&
  lead.services.length > 0;
   




        if (existingRowIndex !== -1) {

      const existingRow = rows[existingRowIndex - 1];
      

     const notificationSent =
  String(existingRow[19]).toUpperCase() === "TRUE";

const updatedRow = [

  lead.leadId,
  existingRow[1] || now,

  lead.name || "",
  lead.phone || "",
  lead.email || "",

  lead.eventType || "",
  lead.eventDate || "",
  lead.guests || "",

  lead.budget || "",
  lead.venue || "",

  Array.isArray(lead.services)
    ? lead.services.join(", ")
    : "",

  lead.requirements || "",
  lead.conversationSummary || "",

  now,

  existingRow[14] || "🟢 New",
  existingRow[15] || "",
  existingRow[16] || "",
  existingRow[17] || "",
  existingRow[18] || "Website Chatbot",
  notificationSent ? "TRUE" : "FALSE",

  Array.isArray(lead.conversation)
    ? lead.conversation
        .map(
          (m: any) =>
            `${m.role === "user" ? "User" : "Assistant"}:\n${m.content}`
        )
        .join("\n\n")
    : "",

  [
  existingRow[21] || "",
  ...uploadedImages.map((img: any) => img.url),
]
  .filter(Boolean)
  .join("\n"),

];
await sheets.spreadsheets.values.update({
  spreadsheetId,
  range: `${sheetName}!A${existingRowIndex}:V${existingRowIndex}`,
  valueInputOption: "RAW",
  requestBody: {
    values: [updatedRow],
  },
});





    } else {

      const newRow = [

  lead.leadId,
  now,

  lead.name || "",
  lead.phone || "",
  lead.email || "",

  lead.eventType || "",
  lead.eventDate || "",
  lead.guests || "",

  lead.budget || "",
  lead.venue || "",

  Array.isArray(lead.services)
    ? lead.services.join(", ")
    : "",

  lead.requirements || "",
  lead.conversationSummary || "",

  now,

  "🟢 New",
  "",
  "",
  "",
  "Website Chatbot",

  "FALSE",

  Array.isArray(lead.conversation)
    ? lead.conversation
        .map(
          (m: any) =>
            `${m.role === "user" ? "User" : "Assistant"}:\n${m.content}`
        )
        .join("\n\n")
    : "",

  uploadedImages
  .map((img: any) => img.url)
  .join("\n"),

];

      await sheets.spreadsheets.values.append({

        spreadsheetId,
        range: `${sheetName}!A:V`,
        valueInputOption: "RAW",

        requestBody: {
          values: [newRow],
        },

      });
      


      

    }
    
    
      } catch { console.error('Events chatbot reporting mirror failed') }
    const complete=!!lead.eventType&&!!lead.eventDate&&!!lead.guests&&!!lead.budget&&!!lead.venue&&lead.services.length>0;
    if(complete){
      try {
        const claimed=await rpc<boolean>('virya_events_notification',{p_id:leadId,p_action:'claim'});
        if(claimed){try{await sendLeadNotification(lead);await rpc<boolean>('virya_events_notification',{p_id:leadId,p_action:'sent'});}catch{await rpc<boolean>('virya_events_notification',{p_id:leadId,p_action:'release'});console.error('Events notification failed');}}
      }catch{console.error('Events notification state unavailable')}
    }
    return bindLead(NextResponse.json({success:true,leadId}),leadId);
  } catch(error) {return failure(error)}
}