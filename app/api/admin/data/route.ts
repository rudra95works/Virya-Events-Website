import {NextResponse} from 'next/server'
import {guard,body,clean,failure,RequestError} from '@/app/lib/events-security'
import {adminToken,adminRpc} from '@/app/lib/events-admin'
export const dynamic='force-dynamic'
export async function GET(req:Request){try{const token=adminToken(req);await guard(req,'admin-read',120);const data=await adminRpc(token,'virya_events_admin_data');return NextResponse.json(data,{headers:{'Cache-Control':'private, no-store'}})}catch(e){return failure(e)}}
export async function POST(req:Request){try{const token=adminToken(req);await guard(req,'admin-write',100);const input=await body(req);const action=clean(input.action,50);if(!input.data||typeof input.data!=='object'||Array.isArray(input.data))throw new RequestError(400,'Invalid data.');const id=await adminRpc(token,'virya_events_admin_action',{p_action:action,p_data:input.data});return NextResponse.json({success:true,id})}catch(e){return failure(e)}}
