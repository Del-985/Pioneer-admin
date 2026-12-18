import {useEffect,useState} from 'react';
import {apiRequest} from '../lib/api.js';
import PayrollOfficialForms from './PayrollOfficialForms.jsx';
const dollar=n=>n==null?'Needs review':(Number(n)/100).toLocaleString('en-US',{style:'currency',currency:'USD'});
const checks={allWagesIncluded:'All paid wages for every business of this employer, including any outside payroll, are reconciled.',ordinaryOhioToledoPayroll:'Ordinary Ohio-resident, Toledo-workplace cash wages only; no special compensation or credits.',identityAndWageClassificationVerified:'Employee legal identity, wage classification, W-2 box treatment and state/local assignments verified.'};
const initial=()=>({allWagesIncluded:false,ordinaryOhioToledoPayroll:false,identityAndWageClassificationVerified:false,futaFullCreditVerified:false,reviewReference:''});
const escapeCsv=v=>'"'+String(v??'').replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"';
export default function PayrollAnnual({businessUnitId}){
 const base='/api/admin/business-units/'+businessUnitId+'/payroll/annual';
 const [year,setYear]=useState(2026),[form,setForm]=useState(initial),[context,setContext]=useState(null),[packets,setPackets]=useState([]),[detail,setDetail]=useState(null),[ot,setOt]=useState({}),[busy,setBusy]=useState(false),[error,setError]=useState(''),[confirmed,setConfirmed]=useState(false);
 const set=(k,v)=>setForm(f=>({...f,[k]:v}));
 useEffect(()=>{let active=true;setContext(null);setOt({});setForm(initial());setError('');Promise.all([apiRequest(base+'/context?year='+year),apiRequest(base)]).then(([c,p])=>{if(active){if(!c.data||!Array.isArray(c.data.persons)||!Array.isArray(p.data))throw Error('Annual payroll context is unavailable. Refresh or verify backend access.');setContext(c.data);setPackets(p.data);}}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};},[base,year]);
 async function act(fn){setBusy(true);setError('');try{await fn();}catch(e){setError(e.message);}finally{setBusy(false);}}
 async function open(id){setConfirmed(false);setDetail((await apiRequest(base+'/'+id)).data);}
 async function prepare(e){e.preventDefault();await act(async()=>{
  const qualifiedOvertime=(context.persons||[]).filter(p=>p.overtimeGross>0&&ot[p.personKey]?.amount!=='').filter(p=>ot[p.personKey]?.amount!=null).map(p=>{
   const x=ot[p.personKey];if(!/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(x.amount))throw Error('Enter a valid qualified overtime dollar amount.');
   return{personKey:p.personKey,premiumCents:Math.round(Number(x.amount)*100),evidence:x.evidence??''};
  });
  const r=await apiRequest(base,{method:'POST',body:JSON.stringify({...form,year,qualifiedOvertime})});setPackets((await apiRequest(base)).data);await open(r.data.id);
 });}
 async function save(){await act(async()=>{
  const d=(await apiRequest(base+'/'+detail.id)).data;setDetail(d);if(d.stale)throw Error('Prepare a fresh packet before exporting.');
  const rows=[['Pioneer annual preparation worksheet',d.year,d.status,'Not an official return — all amounts in cents'],['Employer',d.employerName],['Scope',d.scope],['Conditions',d.conditions],[],['W-2 / W-3 totals','Cents'],...Object.entries(d.figures.w3),['Qualified overtime Code TT',d.figures.qualifiedOvertimeTotalCents],[],['Employee','Internal Person ID',...Object.keys(d.figures.w3),'Code TT Qualified OT','FUTA Wages','Ohio UI Wages']];
  for(const p of d.figures.people){rows.push([p.name,p.personKey,...Object.keys(d.figures.w3).map(k=>p.boxes[k]),p.qualifiedOvertimeCents,p.futaWages,p.ohioUiWages]);}
  rows.push([],['Employee','Person ID','School District','Wages cents','Withheld cents']);for(const p of d.figures.people)for(const [code,v] of Object.entries(p.districts))rows.push([p.name,p.personKey,code,v.wages,v.tax]);
  rows.push([],['Form 940 illustration (full credit)','Cents'],...Object.entries(d.figures.futa),['Recorded 940 deposits',d.futaRecordedDepositCents],[],['Quarter',...Object.keys(d.figures.quarters[0]).filter(k=>k!=='quarter')],...d.figures.quarters.map(q=>Object.values(q)),[],['Review blockers'],...d.blockers.map(b=>[b]));
  const url=URL.createObjectURL(new Blob([rows.map(r=>r.map(escapeCsv).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Pioneer-Annual-Payroll-'+d.year+'-worksheet.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 });}
 const labels={box1:'W-2 Box 1 — Federal wages',box2:'Box 2 — Federal withholding',box3:'Box 3 — Social Security wages',box4:'Box 4 — Social Security withholding',box5:'Box 5 — Medicare wages',box6:'Box 6 — Medicare withholding',box16:'Box 16 — Ohio wages',box17:'Box 17 — Ohio withholding',toledoWages:'Toledo wages',toledoTax:'Toledo withholding'};
 return <section className="payroll-filings"><h2>Annual Payroll Preparation</h2><p>Employer-wide year-end W-2/W-3, Form 940 and Ohio/Toledo reconciliation worksheets. Review and reconcile the annual worksheet before producing official tax-year PDF forms. SSNs are entered only for individual W-2 downloads.</p>
 {error&&<p role="alert">{error}</p>}
 <form className="payment-form" onSubmit={prepare}>
 <label>Tax Year<select aria-label="Annual Tax Year" value={year} onChange={e=>setYear(Number(e.target.value))} disabled={busy}><option>2026</option><option>2027</option></select></label>
 {context&&<><p>{context.employerName} · {context.paymentCount} recorded payments</p>
 {Object.entries(checks).map(([k,v])=><label key={k}><input type="checkbox" checked={form[k]} onChange={e=>set(k,e.target.checked)}/>{v}</label>)}
 <label><input type="checkbox" checked={form.futaFullCreditVerified} onChange={e=>set('futaFullCreditVerified',e.target.checked)}/> Full FUTA credit, timely state contributions and no credit reduction verified.</label>
 {context.persons.filter(p=>p.overtimeGross>0).map(p=><fieldset key={p.personKey}><legend>{p.name} — Recorded Overtime {dollar(p.overtimeGross)}</legend><p>Only independently verified qualifying FLSA overtime premium, not total overtime pay. Leave blank to retain a review blocker.</p><label>Qualified Premium ($)<input value={ot[p.personKey]?.amount??''} onChange={e=>setOt(o=>({...o,[p.personKey]:{...o[p.personKey],amount:e.target.value}}))}/></label><label>Evidence Reference<input value={ot[p.personKey]?.evidence??''} onChange={e=>setOt(o=>({...o,[p.personKey]:{...o[p.personKey],evidence:e.target.value}}))}/></label></fieldset>)}
 <label>Review Evidence Reference<textarea required minLength={12} maxLength={500} value={form.reviewReference} onChange={e=>set('reviewReference',e.target.value)}/></label>
 <button disabled={busy||Object.keys(checks).some(k=>!form[k])}>Prepare Annual Worksheet</button></>}
 </form>
 <h3>Saved Annual Packets</h3>{packets.map(p=><p key={p.id}><button disabled={busy} onClick={()=>act(()=>open(p.id))}>{p.tax_year} · {p.reviewed_at?'Reviewed':'Draft'} · {new Date(p.created_at).toLocaleString()}</button></p>)}
 {detail&&<article className="payment-record"><h3>{detail.employerName} · {detail.year}</h3><p>{detail.stale?'Stale — prepare again':detail.status} · Not filed</p>{!detail.periodClosed&&<p>Year still open — planning draft only.</p>}{detail.blockers.map(b=><p role="alert" key={b}>{b}</p>)}
 <h4>Employer Wage and Withholding Totals</h4><table><thead><tr><th>Item</th><th>Amount</th></tr></thead><tbody>{Object.entries(detail.figures.w3).map(([k,v])=><tr key={k}><td>{labels[k]||k}</td><td>{dollar(v)}</td></tr>)}</tbody></table>
 <h4>Employees ({detail.figures.people.length})</h4>{detail.figures.people.map(p=><details key={p.personKey}><summary>{p.name} · {dollar(p.boxes.box1)}</summary><dl>{Object.entries(p.boxes).map(([k,v])=><div key={k}><dt>{labels[k]||k}</dt><dd>{dollar(v)}</dd></div>)}<dt>Qualified Overtime (Code TT)</dt><dd>{dollar(p.qualifiedOvertimeCents)}</dd></dl>{Object.entries(p.districts).map(([code,v])=><p key={code}>District {code}: Wages {dollar(v.wages)} · Withholding {dollar(v.tax)}</p>)}</details>)}
 <h4>FUTA Preparation</h4><p>Taxable wages {dollar(detail.figures.futa.taxableWages)} · Full-credit illustration {dollar(detail.figures.futa.taxAtFullCreditCents)} · Recorded deposits {dollar(detail.futaRecordedDepositCents)}. Verify credit and quarterly deposit obligations separately.</p>
 <p>{detail.conditions}</p><button disabled={busy||detail.stale} onClick={save}>Download Annual CSV Worksheet</button>
 <label><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/> I reviewed the complete annual worksheet against independent records.</label>
 <button disabled={busy||!confirmed||detail.stale||!detail.periodClosed||detail.blockers.length>0||detail.status==='reviewed'} onClick={()=>act(async()=>{await apiRequest(base+'/'+detail.id+'/review',{method:'POST',body:JSON.stringify({reviewed:true})});await open(detail.id);setPackets((await apiRequest(base)).data);})}>Mark Reviewed</button><PayrollOfficialForms key={detail.id} base={base} detail={detail}/></article>}
 </section>;
}
