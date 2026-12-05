import { NextResponse } from 'next/server'
import { RequestError } from './events-security'
const url=()=>{const x=process.env.EVENTS_SUPABASE_URL;if(!x)throw new Error('Missing auth configuration');return x}
const key=()=>{const x=process.env.EVENTS_SUPABASE_KEY;if(!x)throw new Error('Missing auth configuration');return x}
export const ADMIN_COOKIE='virya_events_admin_session'
export async function adminRpc<T>(token:string,name:string,args:Record<string,unknown>={}):Promise<T>{
 const r=await fetch(url()+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:key(),Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(args),cache:'no-store',signal:AbortSignal.timeout(10000)})
 if(r.status===401||r.status===403) throw new RequestError(403,'You do not have access to Virya Events administration.')
 if(!r.ok) throw new RequestError(400,'Unable to complete this operation. Check your input.')
 return r.json() as Promise<T>
}
export async function authRequest(path:string,data:Record<string,unknown>){
 const r=await fetch(url()+'/auth/v1/'+path,{method:'POST',headers:{apikey:key(),'Content-Type':'application/json'},body:JSON.stringify(data),cache:'no-store',signal:AbortSignal.timeout(10000)})
 if(!r.ok) throw new RequestError(400,'Unable to authenticate. Check your details or try again.')
 return r.json()
}
export function adminToken(req:Request){const token=req.headers.get('cookie')?.match(/(?:^|;\s*)virya_events_admin_session=([^;]+)/)?.[1];if(!token)throw new RequestError(401,'Sign in to continue.');return token}
export function adminSession(res:NextResponse,token:string,seconds:number){res.cookies.set(ADMIN_COOKIE,token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/',maxAge:Math.min(seconds||3600,3600)});return res}

export async function nativeApi<T>(token:string,path:string,method='GET',payload?:unknown,prefer?:string):Promise<T>{
 const headers:Record<string,string>={apikey:key(),Authorization:'Bearer '+token,'Content-Type':'application/json'}
 if(prefer)headers.Prefer=prefer
 const r=await fetch(url()+path,{method,headers,...(payload?{body:JSON.stringify(payload)}:{}),cache:'no-store',signal:AbortSignal.timeout(10000)})
 if(!r.ok)throw new RequestError(r.status===401||r.status===403?403:400,'Native integration rejected the request. Review permissions and input.')
 return (r.status===204||r.headers.get('content-length')==='0'?null:await r.json()) as T
}
