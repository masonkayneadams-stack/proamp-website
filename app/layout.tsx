import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Proamp Electrical | Gold Coast & Northern NSW Electricians',description:'Considered electrical work for Gold Coast and Northern NSW homes, businesses and strata. Explore Proamp’s residential services, lighting, switchboards and smoke alarm upgrades.',robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-AU"><body>{children}</body></html>}
