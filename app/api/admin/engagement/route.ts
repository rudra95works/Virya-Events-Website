import {NextResponse} from 'next/server'
import {randomBytes,createHash} from 'node:crypto'
import {guard,body,clean,failure,RequestError} from '@/app/lib/events-security'
import {adminToken,adminRpc} from '@/app/lib/events-admin'
export const dynamic='force-dynamic'
export async function GET(req:Request){try{const token=adminToken(req);await guard(req,'admin-engagement-read',100);const [core,extended]=await Promise.all([adminRpc(token,'virya_events_admin_data'),adminRpc(token,'virya_events_admin_extended')]);return NextResponse.json({core,extended},{headers:{'Cache-Control':'private, no-store'}})}catch(e){return failure(e)}}
export async function POST(req:Request){try{const token=adminToken(req);await guard(req,'admin-engagement-write',100);const input=await body(req);const action=clean(input.action,50);if(!input.data||typeof input.data!=='object'||Array.isArray(input.data))throw new RequestError(400,'Invalid data.');const data={...input.data as Record<string,unknown>};let share:string|undefined
 if(action==='share_create'){share=randomBytes(32).toString('hex');data.token_hash=createHash('sha256').update(share).digest('hex')}
 const id=await adminRpc(token,'virya_events_admin_extended_action',{p_action:action,p_data:data})
 return NextResponse.json({success:true,id,...(share?{url:'https://events.virya.in/'+(data.kind==='invitation'?'invitation':'portal')+'#'+share}:{})})
 }catch(e){return failure(e)}}
