import type {MetadataRoute} from 'next';
import {services} from './service-data';
export const dynamic='force-static';
// campaign-kit is internal and stays out of here (it is also noindex).
export default function sitemap():MetadataRoute.Sitemap{return ['/','/smoke-alarms/','/projects/',...services.map(s=>`/services/${s.slug}/`),'/privacy/'].map(p=>({url:'https://proampelectrical.com.au'+p}))}
