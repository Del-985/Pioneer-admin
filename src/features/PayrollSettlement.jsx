import {useEffect,useState} from 'react';
import {apiRequest} from '../lib/api.js';
const money=v=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(Number(v)/100);
export default function PayrollSettlement({base,paymentId,onClose,onPosted}){
 const [data,setData]=useState(null),[mapping,setMapping]=useState({}),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const [verifiedAccounts,setVerifiedAccounts]=useState(false),[verifiedNotAlreadyPosted,setVerifiedNotAlreadyPosted]=useState(false),[evidenceReference,setEvidenceReference]=useState('');
 const path=base+'/payments/'+paymentId+'/settlement';
 useEffect(()=>{let active=true;setData(null);setMapping({});setError('');setVerifiedAccounts(false);setVerifiedNotAlreadyPosted(false);setEvidenceReference('');
  apiRequest(path).then(r=>{if(active)setData(r.data);}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};
 },[path]);
 const ready=data?.canPost&&data.lines.every(l=>l.fixedAccountId||mapping[l.role])&&verifiedAccounts&&verifiedNotAlreadyPosted&&evidenceReference.trim().length>=12;
 async function post(e){
  e.preventDefault();if(!ready||busy)return;setBusy(true);setError('');
  try{await apiRequest(path,{method:'POST',body:JSON.stringify({accounts:mapping,verifiedAccounts,verifiedNotAlreadyPosted,evidenceReference:evidenceReference.trim()})});await onPosted();}
  catch(e){setError(e.message);}finally{setBusy(false);}
 }
 return <section className="payment-record">
  <h3>Review Books Settlement{data?' · '+data.employeeName:''}</h3>
  <p>This records accounting entries for a completed payroll payment. It does not send money or remit taxes. Keep existing manual entries separate and reconcile them before posting.</p>
  {error&&<p role="alert" className="form-error">{error}</p>}
  {!data&&!error&&<p>Loading settlement...</p>}
  {data&&<>
   <p>Journal date: {data.payDate}{data.journal?' · Existing journal '+data.journal.id+' ('+data.journal.status+')':''}</p>
   {data.blockers.map(b=><p key={b} role="status">{b}</p>)}
   <form className="payment-form" onSubmit={post}>
    <table><thead><tr><th>Account role</th><th>Debit</th><th>Credit</th></tr></thead><tbody>{data.lines.map(l=><tr key={l.role}><td>{l.label}</td><td>{l.debitCents?money(l.debitCents):'—'}</td><td>{l.creditCents?money(l.creditCents):'—'}</td></tr>)}
    <tr><th>Total</th><th>{money(data.lines.reduce((n,l)=>n+l.debitCents,0))}</th><th>{money(data.lines.reduce((n,l)=>n+l.creditCents,0))}</th></tr></tbody></table>
    {data.canPost&&<>
     {data.lines.map(l=>l.fixedAccountId?<p key={l.role}>{l.label}: {data.accounts.find(a=>a.id===l.fixedAccountId)?.name||'Original payroll payable'}</p>:
     <label key={l.role}>{l.label}<select aria-label={l.label} required disabled={busy} value={mapping[l.role]||''} onChange={e=>setMapping(m=>({...m,[l.role]:e.target.value}))}>
      <option value="">Select {l.accountType} account</option>{data.accounts.filter(a=>a.accountType===l.accountType).map(a=><option key={a.id} value={a.id}>{a.code} · {a.name}</option>)}</select></label>)}
     <label><input type="checkbox" checked={verifiedAccounts} disabled={busy} onChange={e=>setVerifiedAccounts(e.target.checked)}/> I verified the actual payment account, employer payroll expense and each tax liability account against Books.</label>
     <label><input type="checkbox" checked={verifiedNotAlreadyPosted} disabled={busy} onChange={e=>setVerifiedNotAlreadyPosted(e.target.checked)}/> I verified this payment and employer taxes have not already been posted manually or through another process.</label>
     <label>Reconciliation Evidence<textarea minLength={12} maxLength={500} required disabled={busy} value={evidenceReference} onChange={e=>setEvidenceReference(e.target.value)} placeholder="Reference to reviewed accrual, bank record and account reconciliation; no account numbers"/></label>
     <button type="submit" disabled={!ready||busy}>Post Reviewed Settlement to Books</button>
    </>}
   </form>
  </>}
  <button type="button" disabled={busy} onClick={onClose}>Close Settlement Review</button>
 </section>;
}
