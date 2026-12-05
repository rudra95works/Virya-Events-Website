import { put } from '@vercel/blob'
import { NextResponse } from 'next/server'
import { guard, requireLead, newId, RequestError, failure } from '@/app/lib/events-security'
export async function POST(req:Request) {
 try {
  await guard(req,'upload',20,4_000_000)
  const leadId=requireLead(req)
  const data=await req.formData(), files=data.getAll('images')
  if(files.length<1||files.length>3) throw new RequestError(400,'Choose one to three images.')
  const validated: {file:File;ext:string}[]=[]
  for(const file of files) {
   if(!(file instanceof File)||file.size<12||file.size>1_200_000) throw new RequestError(400,'Each image must be smaller than 1.2 MB.')
   const b=new Uint8Array(await file.slice(0,12).arrayBuffer())
   const ext=file.type==='image/jpeg'&&b[0]===255&&b[1]===216&&b[2]===255?'jpg':file.type==='image/png'&&b[0]===137&&b[1]===80&&b[2]===78&&b[3]===71?'png':file.type==='image/webp'&&String.fromCharCode(...b.slice(0,4))==='RIFF'&&String.fromCharCode(...b.slice(8,12))==='WEBP'?'webp':''
   if(!ext) throw new RequestError(400,'Only JPEG, PNG and WebP images are accepted.')
   validated.push({file,ext})
  }
  if(!process.env.BLOB_READ_WRITE_TOKEN) throw new Error('Private storage unavailable')
  const images=await Promise.all(validated.map(async({file,ext})=>{const blob=await put('event-images/'+leadId+'/'+newId()+'.'+ext,file,{access:'private',token:process.env.BLOB_READ_WRITE_TOKEN});return {url:blob.url,filename:'inspiration.'+ext}}))
  return NextResponse.json({success:true,images})
 } catch(e){return failure(e)}
}
