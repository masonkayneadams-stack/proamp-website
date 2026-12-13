export type Answers={state:string;property:string;floors:{bedrooms:number;routes:number}[];wired:string;remote:boolean};
export function calculate(a:Answers){
 if(!['QLD','NSW'].includes(a.state)||!['existing','new'].includes(a.property)||!Array.isArray(a.floors)||a.floors.length<1||a.floors.length>3||typeof a.remote!=='boolean')throw Error('Please check your property answers.');
 for(const f of a.floors)if(!Number.isInteger(f.bedrooms)||f.bedrooms<0||f.bedrooms>10||!Number.isInteger(f.routes)||f.routes<1||f.routes>6)throw Error('Check the bedrooms and connecting areas on each level.');
 const total=a.floors.reduce((s,f)=>s+f.bedrooms+f.routes,0);const known=a.wired!=='unknown';const wired=Number(a.wired);
 if(known&&(!/^\d+$/.test(a.wired)||!Number.isInteger(wired)||wired<0||wired>total))throw Error('Hardwired alarms cannot exceed your suggested total.');
 const review=a.property==='new';const min=Math.max(249,total*119+(a.remote?59:0));const max=Math.max(249,total*149+(a.remote?59:0));
 const price=known?Math.max(249,(total-wired)*119+wired*149+(a.remote?59:0)):null;
 return {total,bedrooms:a.floors.reduce((s,f)=>s+f.bedrooms,0),wired:known?wired:null,wireless:known?total-wired:null,price,min,max,review};
}
export function estimateNotes(a:Answers){const e=calculate(a);return ['SMOKE ALARM ESTIMATE · RATES V2 · GST INCLUDED',`${a.state}; ${a.property==='existing'?'Existing home':'New build / major renovation'}; ${a.floors.length} levels`,...a.floors.map((f,i)=>`Level ${i+1}: ${f.bedrooms} bedrooms, ${f.routes} connecting / exit areas`),`Suggested full-system quantity: ${e.total} (layout unverified)`,`Existing hardwired replacements: ${a.wired}; remote: ${a.remote?'Yes':'No'}`,e.review?'MANUAL QUOTE: new wiring / construction requirements':e.price!==null?`Indicative standard-installation total: $${e.price}`:`Indicative range: $${e.min}–$${e.max}; power supply unknown`,'Rates: wireless $119; hardwired 240V interconnected $149; controller $59; minimum job total $249. Final count, suitability, access and quote to be confirmed.'].join('\n');}
