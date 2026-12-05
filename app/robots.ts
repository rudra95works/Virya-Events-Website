import type {MetadataRoute} from 'next'
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:'/',disallow:['/api/','/admin/','/portal','/invitation']},sitemap:'https://events.virya.in/sitemap.xml'}}
