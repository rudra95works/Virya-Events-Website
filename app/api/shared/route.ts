import {NextResponse} from 'next/server'
import {createHash} from 'node:crypto'
import {guard,body,clean,rpc,failure,RequestError} from '@/app/lib/events-security'
import {servePrivateImage} from '@/app/lib/events-images'
export async function POST(req:Request){
 try{await guard(req,'shared',80);const v=await body(req),token=clean(v.token,64),action=clean(v.action,20)
 if(!/^[0-9a-f]{64}$/.test(token)||!['read','rsvp','asset'].includes(action))throw new RequestError(400,'Invalid access link.')
 const data=v.data&&typeof v.data==='object'&&!Array.isArray(v.data)?v.data:{}
 const result=await rpc<{valid:boolean;pathname?:string}>('virya_events_shared_access',{p_hash:createHash('sha256').update(token).digest('hex'),p_action:action,p_data:data})
 if(!result.valid)throw new RequestError(403,'This link is invalid, expired or revoked.')
 if(action==='asset'&&result.pathname)return await servePrivateImage(result.pathname)
 return NextResponse.json(result,{headers:{'Cache-Control':'private, no-store'}})
 }catch(e){return failure(e)}
}
