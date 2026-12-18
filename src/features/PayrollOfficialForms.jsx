import {useState} from 'react';
import {API_BASE_URL} from '../lib/api.js';

const names={'form-940':'Form 940 — Federal Unemployment Tax','form-w2':'Form W-2 — Employee Wage and Tax Statement','form-w3':'Form W-3 — Informational Transmittal','toledo-w3':'Toledo W-3 — Annual Withholding Reconciliation'};
const yes=(data,key)=>data.has(key);
export default function PayrollOfficialForms({base,detail}){
 const [stored,useStored]=useState(false);
 const available=detail.status==='reviewed'&&!detail.stale&&detail.periodClosed&&!detail.blockers.length;
 const [kind,setKind]=useState(''),[person,setPerson]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[done,setDone]=useState(false);
 const options=Object.keys(names).filter(k=>(detail.year===2026||!['form-940','toledo-w3'].includes(k))&&(detail.figures.people.length||!['form-w2','form-w3'].includes(k)));
 const change=()=>{setError('');setDone(false);};
 const field=(name,label,props={})=><label>{label}<input required name={name} {...props}/></label>;
 const confirm=(name,label)=><label><input type="checkbox" required name={name}/>{label}</label>;
 const address=(prefix='')=><>{field(prefix+'street','Street Address',{maxLength:55})}{field(prefix+'city','City',{maxLength:35})}<label>State<input value="OH" readOnly/></label>{field(prefix+'zip','ZIP Code',{pattern:'[0-9]{5}(-[0-9]{4})?',inputMode:'numeric'})}</>;
 async function download(event){
  event.preventDefault();const form=event.currentTarget,data=new FormData(form),v=k=>String(data.get(k)??'').trim();
  const addr=prefix=>({street:v(prefix+'street'),city:v(prefix+'city'),state:'OH',zip:v(prefix+'zip')});
  const payload={kind,employer:{ein:v('ein'),...addr(''),ohioAccount:v('ohioAccount'),signerName:v('signerName'),signerTitle:v('signerTitle'),phone:v('phone')},verifiedIdentityAndAmounts:yes(data,'verifiedIdentityAndAmounts'),ordinaryOriginalReturn:yes(data,'ordinaryOriginalReturn')};
  if(kind==='form-940')Object.assign(payload,{form940Required:yes(data,'form940Required'),fullCreditAndDepositsVerified:yes(data,'fullCreditAndDepositsVerified'),priorCreditCents:Math.round(Number(v('priorCredit'))*100),overpaymentChoice:v('overpaymentChoice'),noExemptPaymentsOrAdjustments:yes(data,'noExemptPaymentsOrAdjustments')});
  if(kind==='form-w2')Object.assign(payload,{copy:v('copy'),employee:stored?{personKey:person,fromPersonnel:true,password:data.get('password'),otp:v('otp')}:{personKey:person,ssn:v('ssn'),firstName:v('firstName'),lastName:v('lastName'),suffix:v('suffix'),...addr('employee')},allBoxTreatmentVerified:yes(data,'allBoxTreatmentVerified')});
  if(kind==='form-w3')Object.assign(payload,{payerKind:v('payerKind'),contactName:v('contactName'),contactEmail:v('contactEmail'),allBoxTreatmentVerified:yes(data,'allBoxTreatmentVerified'),informationalCopyAcknowledged:yes(data,'informationalCopyAcknowledged')});
  if(kind==='toledo-w3')Object.assign(payload,{toledoAccount:v('toledoAccount'),monthlyRemittancesVerified:yes(data,'monthlyRemittancesVerified'),ordinaryToledoWorkplaceNoRemoteOrExtraResidentTax:yes(data,'ordinaryToledoWorkplaceNoRemoteOrExtraResidentTax'),accountRemainsActive:yes(data,'accountRemainsActive')});
  // SSN is never retained in component state or browser storage.
  if(stored&&form.elements.password){form.elements.password.value='';form.elements.otp.value='';}
  if(form.elements.ssn)form.elements.ssn.value='';
  setBusy(true);change();
  try{
   const response=await fetch(API_BASE_URL+base+'/'+detail.id+'/official-form',{method:'POST',credentials:'include',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
   if(!response.ok){const err=await response.json().catch(()=>null);throw Error(err?.error?.message||'Official form generation failed.');}
   if(!response.headers.get('content-type')?.includes('application/pdf'))throw Error('The server did not return the requested PDF.');
   const suffix=kind==='form-w3'?'-informational-DO-NOT-FILE':kind==='form-w2'?(payload.copy==='employee'?'-employee-copies':'-employer-local-copies'):'-unsigned';
   const url=URL.createObjectURL(await response.blob()),a=document.createElement('a');a.href=url;a.download=kind.toUpperCase()+'-'+detail.year+suffix+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setDone(true);
  }catch(e){setError(e.message);}finally{setBusy(false);}
 }
 return <section className="payroll-official-forms"><h4>Official Tax Forms</h4>
 <p>Generate completed agency PDF templates from this reviewed annual packet. Downloads are unsigned where signatures are required. No filing or payment is initiated.</p>
 {!available?<p>Close the tax year, resolve all blockers, and mark the packet reviewed to generate official forms.</p>:<>
 <label>Official Form<select value={kind} disabled={busy} onChange={e=>{setKind(e.target.value);setPerson('');change();}}><option value="">Select a Form</option>{options.map(k=><option key={k} value={k}>{names[k]}</option>)}</select></label>
 {detail.year===2027&&<p>Form 940 and Toledo W-3 will become available when the official tax-year templates are installed.</p>}
 {kind&&<form key={kind} className="payment-form" autoComplete="off" onSubmit={download}>
 <fieldset disabled={busy}><legend>Verified Employer Information</legend>{field('ein','Employer EIN',{pattern:'[0-9]{2}-?[0-9]{7}',autoComplete:'off'})}{address()}{(kind==='form-w2'||kind==='form-w3')?field('ohioAccount','Ohio Withholding Account ID',{maxLength:20}):null}{field('signerName','Authorized Signer Name',{maxLength:35})}{field('signerTitle','Authorized Signer Title',{maxLength:35})}{field('phone','Employer Phone',{minLength:10,maxLength:20,type:'tel'})}</fieldset>
 {kind==='form-940'&&<fieldset disabled={busy}><legend>FUTA Reconciliation</legend>{field('priorCredit','Verified Prior-Year Overpayment Applied ($)',{type:'number',min:0,max:50000000,step:'0.01',defaultValue:'0.00'})}<label>Overpayment Preference<select name="overpaymentChoice"><option value="carry_forward">Apply to Next Return</option><option value="refund_check">Request Refund</option></select></label>{confirm('form940Required','This employer is required to file Form 940.')}{confirm('fullCreditAndDepositsVerified','Full state unemployment credit, no credit reduction, and completed deposits verified.')}{confirm('noExemptPaymentsOrAdjustments','No exempt payments or special FUTA adjustments.')}</fieldset>}
 {kind==='form-w2'&&<fieldset key={person||'no-person'} disabled={busy}><legend>Employee Information — Confidential</legend><label>Employee<select required value={person} onChange={e=>{setPerson(e.target.value);change();}}><option value="">Select an Employee</option>{detail.figures.people.map(p=><option key={p.personKey} value={p.personKey}>{p.name}</option>)}</select></label>
 {person&&<><label><input type="checkbox" checked={stored} onChange={e=>useStored(e.target.checked)}/>Use verified onboarding identity</label>{stored?<>{field('password','Current password',{type:'password'})}{field('otp','Fresh authenticator code')}</>:<>{field('ssn','Verified Employee SSN',{type:'password',autoComplete:'off',pattern:'[0-9]{3}-?[0-9]{2}-?[0-9]{4}'})}{field('firstName','Legal First Name and Middle Initial',{maxLength:35})}{field('lastName','Legal Last Name',{maxLength:35})}{field('suffix','Suffix',{required:false,maxLength:5})}{address('employee')}</>}<label>Copies<select name="copy"><option value="employee">Employee Copies B, C and 2</option><option value="employer_local">Employer and State/Local Copies 1 and D</option></select></label>{confirm('allBoxTreatmentVerified','Verified W-2 box treatment including qualified overtime and localities; no additional boxes required.')}</>}
 <p>Only the upper form on each two-form sheet is completed. The IRS red Copy A is not generated. Enter the SSN for this download only.</p></fieldset>}
 {kind==='form-w3'&&<fieldset disabled={busy}><legend>Transmittal Information</legend><label>Kind of Payer<select name="payerKind"><option value="941">Form 941</option><option value="944">Form 944</option></select></label>{field('contactName','Employer Contact',{maxLength:35})}{field('contactEmail','Contact Email',{type:'email',maxLength:65})}{confirm('allBoxTreatmentVerified','All W-2 amounts and box treatment verified.')}{confirm('informationalCopyAcknowledged','I understand this downloaded W-3 is informational only and must not be mailed to SSA.')}<p>Submit W-2/W-3 through <a href="https://www.ssa.gov/bso/" target="_blank" rel="noreferrer">SSA Business Services Online</a> or use approved scannable paper copies.</p></fieldset>}
 {kind==='toledo-w3'&&<fieldset disabled={busy}><legend>City Withholding Reconciliation</legend>{field('toledoAccount','Toledo Withholding Account',{maxLength:20})}{confirm('monthlyRemittancesVerified','Monthly remittances independently verified.')}{confirm('ordinaryToledoWorkplaceNoRemoteOrExtraResidentTax','Ordinary Toledo workplace; no remote work or additional resident tax.')}{confirm('accountRemainsActive','Employer withholding account remains active.')}</fieldset>}
 <fieldset disabled={busy}><legend>Final Verification</legend>{confirm('verifiedIdentityAndAmounts','I verified all legal identities, assigned account numbers, and amounts.')}{confirm('ordinaryOriginalReturn','This is an original ordinary-wage return, not a correction or special-case filing.')}</fieldset>
 <button disabled={busy||(kind==='form-w2'&&!person)}>{busy?'Generating PDF…':'Download Official PDF'}</button>{error&&<p role="alert">{error}</p>}{done&&<p role="status">PDF downloaded. Review the document and retain it securely. Not filed.</p>}
 </form>}</>}
 </section>;
}
