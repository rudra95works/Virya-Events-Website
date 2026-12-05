import {notFound} from 'next/navigation'
import Link from 'next/link'
import {SiteHeader} from '@/components/site-header'
import {SiteFooter} from '@/components/site-footer'
import {eventCatalog} from '@/lib/events-catalog'
type Props={params:Promise<{slug:string}>}
export function generateStaticParams(){return eventCatalog.map(e=>({slug:e.slug}))}
export async function generateMetadata({params}:Props){const {slug}=await params;const e=eventCatalog.find(x=>x.slug===slug);return e?{title:e.title+' in Bengaluru',description:e.description,alternates:{canonical:'/events/'+e.slug}}:{}}
export default async function EventPage({params}:Props){const {slug}=await params;const e=eventCatalog.find(x=>x.slug===slug);if(!e)notFound();return <><SiteHeader/><main className="mx-auto max-w-5xl px-6 pt-36 pb-24"><Link href="/events" className="text-sm text-muted-foreground">← All services</Link><h1 className="mt-8 text-4xl font-semibold md:text-6xl">{e.title}</h1><p className="mt-6 max-w-2xl text-lg text-muted-foreground">{e.description} Our Bengaluru team will discuss your priorities, coordinate suitable vendors and prepare an itemised proposal.</p><div className="mt-12 rounded-3xl border bg-card p-8"><h2 className="text-2xl font-semibold">What happens next</h2><ol className="mt-5 list-decimal space-y-3 pl-6 text-muted-foreground"><li>Share your date, venue, guest count and budget.</li><li>Discuss suitable services and availability.</li><li>Review a tailored proposal and confirm your booking in writing.</li></ol></div><Link href="/#contact" className="mt-8 inline-flex rounded-full bg-primary px-7 py-3 text-primary-foreground">Request a quote →</Link><Link href="/packages" className="ml-4 inline-flex rounded-full border px-7 py-3">Explore packages</Link></main><SiteFooter/></>}
