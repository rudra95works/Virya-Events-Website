import {NextResponse} from 'next/server'
import {guard,body,clean,contact,uuid,newId,failure,RequestError} from '@/app/lib/events-security'
import {adminToken,adminRpc,nativeApi} from '@/app/lib/events-admin'
export const dynamic='force-dynamic'
export async function GET(req:Request){try{const token=adminToken(req);await guard(req,'integration-read',80);const [core,history,stats]=await Promise.all([adminRpc(token,'virya_events_admin_data'),adminRpc(token,'virya_events_integration_history'),adminRpc(token,'virya_events_marketing_stats')]);let members:unknown[]=[];try{members=await nativeApi<unknown[]>(token,'/rest/v1/work_members?select=id,full_name&order=full_name')}catch{console.error('Work member list unavailable')}return NextResponse.json({core,history,stats,members},{headers:{'Cache-Control':'private, no-store'}})}catch(e){return failure(e)}}
export async function POST(req:Request){try{const token=adminToken(req);await guard(req,'integration-write',40);const input=await body(req),projectId=input.project_id,kind=clean(input.target,20);const core=await adminRpc<{projects:{id:string;title:string;event_date?:string}[]}>(token,'virya_events_admin_data');const project=core.projects.find(p=>p.id===projectId);if(!project)throw new RequestError(400,'Choose an event.')
 let external:string
 if(kind==='work'){
  if(!uuid(input.assignee))throw new RequestError(400,'Choose a team member.')
  const task=clean(input.title,140),desc=clean(input.description,3000),priority=clean(input.priority,20),due=clean(input.due_at,30)
  if(!task||!['low','normal','high','urgent'].includes(priority))throw new RequestError(400,'Enter a valid task.')
  const dueAt=due?new Date(due+'T18:00:00+05:30').toISOString():null
  external=await adminRpc<string>(token,'work_create_task',{p_title:('[Events] '+task).slice(0,180),p_description:'Event: '+project.title+'\nEvents reference: '+project.id+'\n'+desc,p_assignees:[input.assignee],p_due_at:dueAt,p_priority:priority})
 }else if(kind==='retails'){
  if(input.consent!==true)throw new RequestError(400,'Confirm customer consent to share this enquiry with Virya Retails.')
  const details=contact(input,true),quantity=clean(input.quantity,80),apparel=clean(input.apparel,100)
  if(!quantity||!apparel)throw new RequestError(400,'Enter apparel and quantity.')
  external=newId()
  await nativeApi(token,'/rest/v1/group_inquiries','POST',{id:external,...details,group_type:'Event merchandise',apparel,quantity,event_date:project.event_date||null,details:'Virya Events reference '+project.id+' · '+clean(input.description,3000),status:'new',callback_requested:true},'return=minimal')
 }else throw new RequestError(400,'Unknown integration.')
 let recorded=true;try{await adminRpc(token,'virya_events_integration_history',{p_project:project.id,p_target:kind,p_external:external})}catch{recorded=false}
 return NextResponse.json({success:true,externalId:external,recorded})
 }catch(e){return failure(e)}}
