import { NextResponse } from 'next/server'
import { google } from 'googleapis'
import { guard,body,contact,clean,newId,saveLead,failure,RequestError } from '@/app/lib/events-security'
export async function POST(req:Request) {
 try {
  await guard(req,'contact',12)
  const v=await body(req), details=contact(v,true), eventType=clean(v.eventType,100), eventDetails=clean(v.eventDetails,5000)
  if(!eventType) throw new RequestError(400,'Choose an event type.')
  const id=newId()
  await saveLead(id,eventType==='Vendor partnership'?'vendor':'contact',{...details,eventType,eventDetails})
  // Keep the existing reporting sheet as a best-effort mirror, not the primary record.
  try {
   const auth=new google.auth.GoogleAuth({credentials:{project_id:process.env.GOOGLE_PROJECT_ID,client_email:process.env.GOOGLE_CLIENT_EMAIL,private_key:process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g,'\n')},scopes:['https://www.googleapis.com/auth/spreadsheets']})
   await google.sheets({version:'v4',auth}).spreadsheets.values.append({spreadsheetId:process.env.GOOGLE_CONTACT_SHEET_ID,range:'Sheet1!A:I',valueInputOption:'RAW',requestBody:{values:[[new Date().toISOString(),id,details.name,details.phone,details.email,eventType,eventDetails,'New','Website Contact Form']]}})
  } catch { console.error('Events contact reporting mirror failed') }
  return NextResponse.json({success:true,leadId:id})
 } catch(e) {return failure(e)}
}
