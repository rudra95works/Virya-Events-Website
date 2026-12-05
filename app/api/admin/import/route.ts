import {NextResponse} from 'next/server'
import {google} from 'googleapis'
import {guard,body,clean,uuid,failure,RequestError} from '@/app/lib/events-security'
import {adminToken,adminRpc} from '@/app/lib/events-admin'
type Row={id:string;source:string;status:string;created_at:string|null;notification_sent:boolean;payload:Record<string,unknown>}
function date(v:unknown){const s=clean(v,100);if(!/^\d{4}-\d{2}-\d{2}/.test(s))return null;const d=new Date(s);return Number.isNaN(d.getTime())?null:d.toISOString()}
function status(v:unknown){const s=clean(v,100).toLowerCase();return ['contacted','quoted','confirmed','closed','lost'].find(x=>s.includes(x))||'new'}
async function load(source:string,start:number){
 const auth=new google.auth.GoogleAuth({credentials:{project_id:process.env.GOOGLE_PROJECT_ID,client_email:process.env.GOOGLE_CLIENT_EMAIL,private_key:process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g,'\n')},scopes:['https://www.googleapis.com/auth/spreadsheets.readonly']})
 const spreadsheetId=source==='chatbot'?process.env.GOOGLE_SHEET_ID:process.env.GOOGLE_CONTACT_SHEET_ID
 if(!spreadsheetId)throw new RequestError(503,'Reporting sheet is not configured.')
 const end=start+99,raw=(await google.sheets({version:'v4',auth}).spreadsheets.values.get({spreadsheetId,range:'Sheet1!A'+start+':'+(source==='chatbot'?'V':'I')+end})).data.values||[]
 const rows:Row[]=[]
 for(const r of raw){
  const id=source==='chatbot'?r[0]:r[1]
  if(!uuid(id))continue
  const payload=source==='chatbot'?{name:clean(r[2],120),phone:clean(r[3],40),email:clean(r[4],254),eventType:clean(r[5],100),eventDate:clean(r[6],100),guests:clean(r[7],100),budget:clean(r[8],100),venue:clean(r[9],200),services:clean(r[10],1500).split(',').map(x=>x.trim()).filter(Boolean),requirements:clean(r[11],3000),conversationSummary:clean(r[12],2000),legacy_image_reference:clean(r[21],2000)}:{name:clean(r[2],120),phone:clean(r[3],40),email:clean(r[4],254),eventType:clean(r[5],100),eventDetails:clean(r[6],3000)}
  rows.push({id,source,status:status(source==='chatbot'?r[14]:r[7]),created_at:date(source==='chatbot'?r[1]:r[0]),notification_sent:source==='chatbot'?String(r[19]).toUpperCase()==='TRUE':false,payload})
 }
 return {rows,scanned:raw.length,skipped:raw.length-rows.length,next:raw.length===100?end+1:null}
}
export async function POST(req:Request){try{const token=adminToken(req);await guard(req,'historical-import',30);await adminRpc(token,'virya_events_admin_data');const input=await body(req),source=clean(input.source,20),start=Number(input.start||2);if(!['chatbot','contact'].includes(source)||!Number.isInteger(start)||start<2||start>100000)throw new RequestError(400,'Invalid import selection.')
 const {rows,scanned,skipped,next}=await load(source,start)
 const imported=input.commit===true&&rows.length?await adminRpc<number>(token,'virya_events_import_leads',{p_rows:rows}):0
 return NextResponse.json({scanned,eligible:rows.length,skipped,next,imported,preview:input.commit!==true})
 }catch(e){return failure(e)}}
