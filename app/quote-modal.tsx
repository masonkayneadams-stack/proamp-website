'use client';
import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Check,Phone,X} from 'lucide-react';
import {sendEnquiry} from './enquiry';
import {u} from './base-path';

/**
 * Popup quote form. Any link or button with a `data-quote` attribute opens it;
 * without JavaScript those links still fall back to their normal href.
 */
export default function QuoteModal({service='Smoke alarm quote request'}:{service?:string}){
 const ref=useRef<HTMLDialogElement>(null);
 const [busy,setBusy]=useState(false),[result,setResult]=useState(''),[error,setError]=useState('');

 useEffect(()=>{
  function onClick(e:MouseEvent){
   const t=(e.target as HTMLElement|null)?.closest('[data-quote]');
   if(!t||!ref.current)return;
   e.preventDefault();setError('');ref.current.showModal();
  }
  document.addEventListener('click',onClick);
  return()=>document.removeEventListener('click',onClick);
 },[]);

 function close(){ref.current?.close();if(result){setResult('')}}

 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setError('');
  const f=new FormData(e.currentTarget);
  try{setResult(await sendEnquiry(f,{service}));e.currentTarget?.reset?.()}
  catch(err){setError(err instanceof Error?err.message:'Please try again.')}
  finally{setBusy(false)}
 }

 return <dialog ref={ref} className="quote-modal" aria-labelledby="quote-title" onClick={e=>{if(e.target===ref.current)close()}}>
  <div className="quote-modal-card form-card">
   <button type="button" className="quote-close" aria-label="Close" onClick={close}><X size={20}/></button>
   {result?<div className="success" role="status"><div className="success-icon"><Check size={30}/></div><h3 id="quote-title">Your quote request is in.</h3><p>Thank you. Proamp will call to confirm what your home needs and give you a firm price.</p><p><strong>No appointment is confirmed yet.</strong> We’ll agree the scope, price and time with you by phone.</p><small>Reference: {result}</small><a className="button" href="tel:0401881025">Need us sooner? Call 0401 881 025 <Phone size={16}/></a></div>:
   <form onSubmit={submit}>
    <h3 id="quote-title">Get my quote</h3>
    <p className="form-intro">Leave your details and we’ll call with a quote for your smoke alarms.</p>
    <div className="fields">
     <label>Full name *<input autoComplete="name" name="name" placeholder="Your name" required maxLength={150}/></label>
     <label>Phone number *<input autoComplete="tel" name="phone" type="tel" placeholder="04XX XXX XXX" required pattern="[+0-9 ()-]{8,20}"/></label>
     <label>Email <span>(optional)</span><input autoComplete="email" name="email" type="email" placeholder="you@email.com" maxLength={200}/></label>
     <label>Property suburb / postcode *<input name="suburb" autoComplete="address-level2" placeholder="e.g. Elanora 4221" required maxLength={200}/></label>
     <label>I’m a…<select name="role"><option>Homeowner</option><option>Landlord</option><option>Property manager</option><option>Tenant</option></select></label>
     <label>Bedrooms<select name="bedrooms" defaultValue="Not sure">{['Not sure','1','2','3','4','5+'].map(x=><option key={x}>{x}</option>)}</select></label>
     <label className="full">Best time for a callback<select name="time"><option>Any time during business hours</option><option>Morning</option><option>Afternoon</option></select></label>
     <label className="full">Anything else? <span>(optional)</span><textarea name="notes" placeholder="e.g. number of levels, existing hardwired alarms, access notes." maxLength={1500} rows={2}/></label>
    </div>
    <label className="hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
    <label className="consent"><input name="consent" type="checkbox" required/><span>I agree to Proamp contacting me about this enquiry. <a href={u('/privacy')} target="_blank">Privacy notice</a>.</span></label>
    {error&&<p className="error" role="alert">{error}</p>}
    <button className="button submit" disabled={busy}>{busy?'Sending your request…':'Send my quote request'}<ArrowUpRight size={19}/></button>
    <p className="form-foot">No payment required. We’ll confirm your quote by phone.</p>
   </form>}
  </div>
 </dialog>;
}
