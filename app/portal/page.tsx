import {EventSharePage} from '@/components/event-share-page'
export const metadata={title:'Your Event',robots:{index:false,follow:false},referrer:'no-referrer' as const}
export default function Portal(){return <EventSharePage kind="portal"/>}
