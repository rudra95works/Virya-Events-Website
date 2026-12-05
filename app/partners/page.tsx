import {SiteHeader} from '@/components/site-header'
import {SiteFooter} from '@/components/site-footer'
import {VendorApplication} from '@/components/vendor-application'
export const metadata={title:'Vendor Partnerships',description:'Apply to partner with Virya Events as an event service provider.',alternates:{canonical:'/partners'}}
export default function Partners(){return <><SiteHeader/><main className="mx-auto max-w-4xl px-6 pt-36 pb-24"><h1 className="text-4xl font-semibold md:text-6xl">Partner with Virya Events</h1><p className="mt-5 text-lg text-muted-foreground">We welcome applications from decorators, caterers, venue operators, photographers, performers and event production specialists. Our team reviews each application before confirming any partnership.</p><div className="mt-10"><VendorApplication/></div></main><SiteFooter/></>}
