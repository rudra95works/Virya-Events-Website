import {EventSharePage} from '@/components/event-share-page'
export const metadata={title:'Event Invitation',robots:{index:false,follow:false},referrer:'no-referrer' as const}
export default function Invitation(){return <EventSharePage kind="invitation"/>}
