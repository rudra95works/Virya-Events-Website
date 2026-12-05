import type {MetadataRoute} from 'next'
import {eventCatalog} from '@/lib/events-catalog'
export default function sitemap():MetadataRoute.Sitemap{return ['','/events','/packages','/partners','/privacy-policy','/terms-and-conditions','/refund-and-cancellation','/disclaimer',...eventCatalog.map(e=>'/events/'+e.slug)].map(path=>({url:'https://events.virya.in'+path}))}
