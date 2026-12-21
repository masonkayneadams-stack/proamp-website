import {ArrowUpRight,Star} from 'lucide-react';
import {GOOGLE_PROFILE,GOOGLE_REVIEW} from './links';
// Word-for-word excerpts from public Google reviews. Update the rating and count if they change.
const RATING='5.0',COUNT=8;
const reviews=[
 ['Mason installed my ceiling fan, he did an amazing job','Maree G','Ceiling fan installation'],
 ['Very friendly and professional. Job was done perfectly and efficiently.','Jake P','Google review'],
 ['Reliable, friendly, honest and on time.','Katherine S','Google review'],
];
function Stars(){return <span className="stars" aria-hidden="true">{[0,1,2,3,4].map(i=><Star key={i} size={18} fill="currentColor" strokeWidth={0}/>)}</span>}
export default function Reviews(){return <section className="section reviews" id="reviews"><div className="reviews-lead"><div className="eyebrow">GOOGLE REVIEWS</div><div className="reviews-score"><strong>{RATING}</strong><div><Stars/><span>out of 5, from {COUNT} Google reviews</span></div></div><a className="textlink" href={GOOGLE_PROFILE} target="_blank" rel="noopener">Read them on Google <ArrowUpRight size={16}/></a><a className="textlink" href={GOOGLE_REVIEW} target="_blank" rel="noopener">Leave a review <ArrowUpRight size={16}/></a></div><div className="reviews-grid">{reviews.map(([text,name,job])=><figure key={name}><Stars/><blockquote>“{text}”</blockquote><figcaption><strong>{name}</strong><span>{job}</span></figcaption></figure>)}</div></section>}
