import {NextResponse} from 'next/server'
import {guard,uuid,clean,failure,RequestError} from '@/app/lib/events-security'
import {adminToken,adminRpc} from '@/app/lib/events-admin'
import {uploadPrivateImage,removeNewImage,servePrivateImage} from '@/app/lib/events-images'
export const dynamic='force-dynamic'
export async function GET(req:Request){try{const token=adminToken(req);await guard(req,'admin-image-read',100);await adminRpc(token,'virya_events_admin_data');return await servePrivateImage(new URL(req.url).searchParams.get('path')||'')}catch(e){return failure(e)}}
export async function POST(req:Request){try{const token=adminToken(req);await guard(req,'admin-image-upload',30,4000000);const core=await adminRpc<{projects:{id:string}[]}>(token,'virya_events_admin_data');const form=await req.formData(),projectId=form.get('project_id'),file=form.get('image');if(!uuid(projectId)||!core.projects.some(p=>p.id===projectId)||!(file instanceof File))throw new RequestError(400,'Choose a valid event and image.')
 const blob=await uploadPrivateImage(file,'delivery/'+projectId)
 try{await adminRpc(token,'virya_events_admin_extended_action',{p_action:'asset_create',p_data:{project_id:projectId,pathname:blob.pathname,filename:clean(file.name,120)||'Event photograph'}})}catch(e){await removeNewImage(blob.pathname).catch(()=>{});throw e}
 return NextResponse.json({success:true})
 }catch(e){return failure(e)}}
