import { NextResponse } from 'next/server'
import { guard,body,clean,failure,RequestError } from '@/app/lib/events-security'
import { authRequest,adminRpc,adminSession,ADMIN_COOKIE } from '@/app/lib/events-admin'
export async function POST(req:Request) {
 try{
  await guard(req,'admin-auth',12,8000)
  const input=await body(req), action=clean(input.action,20)
  if(action==='logout'){const res=NextResponse.json({success:true});res.cookies.set(ADMIN_COOKIE,'',{httpOnly:true,secure:true,sameSite:'strict',path:'/',maxAge:0});return res}
  const email=clean(input.email,254).toLowerCase()
  if(email!=='rudra@virya.in')throw new RequestError(403,'This account is not authorised for Events administration.')
  if(action==='otp'){await authRequest('otp',{email,create_user:false});return NextResponse.json({success:true,message:'Check your email for a sign-in code.'})}
  const session=action==='verify'?await authRequest('verify',{email,token:clean(input.code,12),type:'email'}):action==='password'?await authRequest('token?grant_type=password',{email,password:typeof input.password==='string'?input.password.slice(0,256):''}):null
  if(!session?.access_token)throw new RequestError(400,'Invalid sign-in request.')
  await adminRpc(session.access_token,'virya_events_admin_data')
  return adminSession(NextResponse.json({success:true}),session.access_token,session.expires_in)
 }catch(e){return failure(e)}
}
