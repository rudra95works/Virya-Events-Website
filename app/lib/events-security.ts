import { createHmac, timingSafeEqual, randomUUID } from 'node:crypto'
import { NextResponse } from 'next/server'
export class RequestError extends Error { constructor(public status: number, message: string) { super(message) } }
const secret=()=>{ const s=process.env.EVENTS_SERVER_SECRET; if(!s) throw new Error('Events configuration missing'); return s }
const hash=(value:string)=>createHmac('sha256',secret()).update(value).digest('hex')
export const newId=()=>randomUUID()
export const uuid=(v:unknown):v is string=>typeof v==='string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v)
export function clean(v:unknown,max=1000):string { return typeof v==='string'?v.trim().slice(0,max):'' }
export function contact(v:Record<string,unknown>, emailRequired=false) {
 const name=clean(v.name,120), phone=clean(v.phone,30), email=clean(v.email,254)
 if(!name || !/^(?:\+?91[ -]?)?[6-9]\d{9}$/.test(phone.replace(/[ -]/g,'')) || ((emailRequired||email)&& !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) throw new RequestError(400,'Please enter valid contact details.')
 return {name,phone,email}
}
export async function rpc<T>(name:string,args:Record<string,unknown>):Promise<T> {
 const url=process.env.EVENTS_SUPABASE_URL,key=process.env.EVENTS_SUPABASE_KEY
 if(!url||!key) throw new Error('Events database configuration missing')
 const r=await fetch(url+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({...args,p_secret:secret()}),cache:'no-store',signal:AbortSignal.timeout(8000)})
 if(!r.ok) throw new Error('Events database unavailable: '+r.status)
 return r.json() as Promise<T>
}
export async function guard(req:Request,endpoint:string,limit:number,maxBytes=128000) {
 const origin=req.headers.get('origin')
 if(origin && origin!==new URL(req.url).origin && origin!=='https://events.virya.in') throw new RequestError(403,'Origin not allowed.')
 if(Number(req.headers.get('content-length')||0)>maxBytes) throw new RequestError(413,'Request too large.')
 const ip=(req.headers.get('x-vercel-forwarded-for')||req.headers.get('x-forwarded-for')||'unknown').split(',')[0].trim()
 if(!await rpc<boolean>('virya_events_rate_limit',{p_bucket:hash(endpoint+':'+ip),p_limit:limit})) throw new RequestError(429,'Too many requests. Please try again later.')
}
export async function body(req:Request) {
 const raw=await req.text()
 if(Buffer.byteLength(raw)>128000) throw new RequestError(413,'Request too large.')
 let v:unknown; try {v=JSON.parse(raw)} catch {throw new RequestError(400,'Invalid request.')}
 if(!v||typeof v!=='object'||Array.isArray(v)) throw new RequestError(400,'Invalid request.')
 return v as Record<string,unknown>
}
export function bindLead(res:NextResponse,id:string) {
 const expiry=Date.now()+86400000
 res.cookies.set('virya_event_session',id+'.'+expiry+'.'+hash(id+'.'+expiry),{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:86400})
 return res
}
export function requireLead(req:Request,id?:unknown) {
 const cookie=req.headers.get('cookie')?.match(/(?:^|;\s*)virya_event_session=([^;]+)/)?.[1]||''
 const [owner,expiry,signature]=cookie.split('.')
 if(!uuid(owner)||!/^\d+$/.test(expiry||'')||Number(expiry)<Date.now()||!signature||! /^[0-9a-f]{64}$/.test(signature)||!timingSafeEqual(Buffer.from(signature),Buffer.from(hash(owner+'.'+expiry)))|| (id&&id!==owner)) throw new RequestError(403,'Please restart your planning session.')
 return owner
}
export async function saveLead(id:string,source:string,payload:Record<string,unknown>) {
 if(!await rpc<boolean>('virya_events_save_lead',{p_id:id,p_source:source,p_payload:payload})) throw new Error('Lead could not be saved.')
}
export function failure(error:unknown) {
 if(error instanceof RequestError) return NextResponse.json({success:false,error:error.message},{status:error.status})
 console.error('Events request failed')
 return NextResponse.json({success:false,error:'Unable to complete your request. Please try again.'},{status:503})
}
