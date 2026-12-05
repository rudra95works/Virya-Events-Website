import {get,put,del} from '@vercel/blob'
import {newId,RequestError} from './events-security'
const token=()=>{if(!process.env.BLOB_READ_WRITE_TOKEN)throw new Error('Private storage unavailable');return process.env.BLOB_READ_WRITE_TOKEN}
export async function uploadPrivateImage(file:File,prefix:string){
 if(!(file instanceof File)||file.size<12||file.size>1200000)throw new RequestError(400,'Each image must be up to 1.2 MB.')
 const b=new Uint8Array(await file.slice(0,12).arrayBuffer())
 const ext=file.type==='image/jpeg'&&b[0]===255&&b[1]===216&&b[2]===255?'jpg':file.type==='image/png'&&b[0]===137&&b[1]===80&&b[2]===78&&b[3]===71?'png':file.type==='image/webp'&&String.fromCharCode(...b.slice(0,4))==='RIFF'&&String.fromCharCode(...b.slice(8,12))==='WEBP'?'webp':''
 if(!ext)throw new RequestError(400,'Use JPEG, PNG or WebP images.')
 return put(prefix+'/'+newId()+'.'+ext,file,{access:'private',token:token()})
}
export async function removeNewImage(path:string){await del(path,{token:token()})}
export function validImagePath(path:string){return /^(event-images|delivery)\/[0-9a-f-]{36}\/[0-9a-f-]{36}\.(jpg|png|webp)$/.test(path)}
export async function servePrivateImage(path:string){
 if(!validImagePath(path))throw new RequestError(400,'Invalid image.')
 const image=await get(path,{access:'private',token:token()})
 if(!image||!image.stream)throw new RequestError(404,'Image not found.')
 const contentType=path.endsWith('.png')?'image/png':path.endsWith('.webp')?'image/webp':'image/jpeg'
 return new Response(image.stream,{headers:{'Content-Type':contentType,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Disposition':'attachment; filename="virya-event.'+path.split('.').pop()+'"'}})
}
