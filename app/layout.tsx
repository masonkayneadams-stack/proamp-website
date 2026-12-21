import type { Metadata } from 'next';
import './globals.css';
const SITE='https://proampelectrical.com.au';
const description='Licensed electricians for Gold Coast and Northern NSW homes, businesses and strata. Smoke alarms, lighting, switchboards, repairs and testing. Call 0401 881 025.';
export const metadata: Metadata = {metadataBase:new URL(SITE),title:'Electricians Gold Coast & Northern NSW | Proamp Electrical',description,alternates:{canonical:'./'},openGraph:{type:'website',siteName:'Proamp Electrical',locale:'en_AU',images:[{url:'/work-11.jpg',width:943,height:746,alt:'Living room and kitchen with downlights, pendants and strip lighting'}]}};
const business={'@context':'https://schema.org','@type':'Electrician',name:'Proamp Electrical Contractors',url:SITE+'/',telephone:'+61401881025',email:'admin@proampelectrical.com.au',image:SITE+'/work-11.jpg',logo:SITE+'/proamp-logo.png',founder:{'@type':'Person',name:'Mason Adams'},areaServed:['Gold Coast QLD','Northern Rivers NSW','Tweed Heads NSW']};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-AU"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(business)}}/>{children}</body></html>}
