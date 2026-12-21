import type { Metadata } from 'next';
import {DM_Sans,Manrope} from 'next/font/google';
import './globals.css';
import {INSTAGRAM,GOOGLE_PROFILE} from './links';
const dm=DM_Sans({subsets:['latin'],variable:'--font-dm',display:'swap'});
const manrope=Manrope({subsets:['latin'],variable:'--font-manrope',display:'swap'});
const SITE='https://proampelectrical.com.au';
const description='Licensed electricians for Gold Coast and Northern NSW homes, businesses and strata. Smoke alarms, lighting, switchboards, repairs and testing. Call 0401 881 025.';
export const metadata: Metadata = {metadataBase:new URL(SITE),title:'Electricians Gold Coast & Northern NSW | Proamp Electrical',description,alternates:{canonical:'./'},openGraph:{type:'website',siteName:'Proamp Electrical',locale:'en_AU',images:[{url:'/work-11.jpg',width:943,height:746,alt:'Living room and kitchen with downlights, pendants and strip lighting'}]}};
const business={'@context':'https://schema.org','@type':'Electrician',name:'Proamp Electrical Contractors',url:SITE+'/',telephone:'+61401881025',email:'admin@proampelectrical.com.au',image:SITE+'/work-11.jpg',logo:SITE+'/proamp-logo.png',sameAs:[INSTAGRAM,GOOGLE_PROFILE],founder:{'@type':'Person',name:'Mason Adams'},areaServed:['Gold Coast QLD','Northern Rivers NSW','Tweed Heads NSW']};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-AU" className={`${dm.variable} ${manrope.variable}`}><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(business)}}/>{children}</body></html>}
