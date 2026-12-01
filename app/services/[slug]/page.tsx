import {notFound} from 'next/navigation';
import Premium from '../../premium';
import {services} from '../../service-data';
export const dynamicParams=false;
export function generateStaticParams(){return services.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=services.find(s=>s.slug===slug);return {title:s?`${s.title} Gold Coast & Northern NSW | Proamp Electrical`:'Proamp Electrical',description:s?.summary}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const{slug}=await params;const s=services.find(s=>s.slug===slug);if(!s)notFound();return <Premium service={s}/>}
