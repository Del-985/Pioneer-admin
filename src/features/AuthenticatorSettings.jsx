import {useEffect,useState} from 'react';
import {apiRequest} from '../lib/api.js';
import {useAuth} from '../context/AuthContext.jsx';

export default function AuthenticatorSettings(){
 const {refreshSession}=useAuth();
 const [status,setStatus]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const [password,setPassword]=useState(''),[otp,setOtp]=useState(''),[setup,setSetup]=useState(null),[recovery,setRecovery]=useState(null),[saved,setSaved]=useState(false),[disabled,setDisabled]=useState(false);
 async function load(){const result=await apiRequest('/api/auth/mfa');setStatus(result.data);}
 useEffect(()=>{let active=true;apiRequest('/api/auth/mfa').then(r=>{if(active)setStatus(r.data);}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};},[]);
 async function perform(action){setBusy(true);setError('');try{await action();}catch(e){setError(e.message||'Unable to update security settings.');}finally{setBusy(false);}}
 async function start(e){e.preventDefault();await perform(async()=>{const r=await apiRequest('/api/auth/mfa/setup',{method:'POST',body:JSON.stringify({password})});setSetup(r.data);setPassword('');});}
 async function confirm(e){e.preventDefault();await perform(async()=>{const r=await apiRequest('/api/auth/mfa/confirm',{method:'POST',body:JSON.stringify({password,otp,setupToken:setup.setupToken})});setRecovery(r.data.recoveryCodes);setSetup(null);setPassword('');setOtp('');});}
 async function disable(e){e.preventDefault();await perform(async()=>{if(!window.confirm('Disable the authenticator and sign out all sessions?'))return;await apiRequest('/api/auth/mfa/disable',{method:'POST',body:JSON.stringify({password,otp})});setPassword('');setOtp('');setDisabled(true);});}
 async function revoke(device){if(!window.confirm(device?'Forget this browser for future sign-ins?':'Forget all remembered browsers?'))return;await perform(async()=>{await apiRequest('/api/auth/mfa/devices'+(device?'/'+encodeURIComponent(device.id):''),{method:'DELETE'});await load();});}
 const passwordField=<><label className="field-label" htmlFor="mfa-password">Current Password</label><input id="mfa-password" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required maxLength={200}/></>;
 const otpField=<><label className="field-label" htmlFor="mfa-code">Verification Code</label><input id="mfa-code" autoComplete="one-time-code" autoCapitalize="none" spellCheck={false} value={otp} onChange={e=>setOtp(e.target.value)} pattern={setup?'[0-9]{6}':'([0-9]{6}|[a-fA-F0-9]{32})'} required maxLength={setup?6:32}/></>;
 return <div className="management-card account-form">
  <h2>Pioneer Authenticator</h2>
  {error&&<p className="form-error">{error}</p>}
  {recovery?<><p>Authenticator enabled. All existing sessions have been revoked. Store these single-use recovery codes somewhere secure and separate from your phone. They will not be shown again.</p><div style={{fontFamily:'monospace',overflowWrap:'anywhere',userSelect:'text'}}>{recovery.map(code=><p key={code}>{code}</p>)}</div><label><input type="checkbox" checked={saved} onChange={e=>setSaved(e.target.checked)}/> I Have Stored My Recovery Codes</label><button type="button" className="primary-button" disabled={!saved} onClick={()=>{setRecovery(null);void refreshSession();}}>Return to Sign In</button></>:
   disabled?<><p>Authenticator disabled. Sign in again to continue.</p><button className="primary-button" onClick={()=>void refreshSession()}>Return to Sign In</button></>:
   !status?<p>Security settings are not available yet.</p>:
   status.enabled?<><p>Two-Step Verification: Enabled</p>
    <h3>Remembered Devices</h3><p>Remembered browsers still require your password. Trust expires after 30 days. Forgetting a browser does not end its active session.</p>
    {!status.devices.length?<p>No remembered browsers.</p>:status.devices.map(d=><div key={d.id} style={{display:'flex',gap:12,flexWrap:'wrap',alignItems:'center',padding:'8px 0',borderBottom:'1px solid #ddd'}}><div style={{flex:1}}><strong>{d.name}{d.current?' (This Browser)':''}</strong><div>Last Used: {new Date(d.lastUsedAt).toLocaleString()}</div><div>Expires: {new Date(d.expiresAt).toLocaleDateString()}</div></div><button type="button" className="secondary-button" disabled={busy} onClick={()=>void revoke(d)}>Forget</button></div>)}
    {status.devices.length>0&&<button type="button" className="secondary-button" disabled={busy} onClick={()=>void revoke()}>Forget All Devices</button>}
    <form onSubmit={disable} style={{display:'grid',gap:10}}><h3>Disable Authenticator</h3>{passwordField}{otpField}<button type="submit" className="secondary-button" disabled={busy}>Disable Authenticator</button></form></>:
   status.enrollmentAvailable?(setup?<form onSubmit={confirm} style={{display:'grid',gap:10}}><p>Open Pioneer Authenticator on your Android device and enter this setup key. It expires in ten minutes. Keep it private.</p><code style={{overflowWrap:'anywhere',userSelect:'text'}}>{setup.setupKey}</code><p>Enter your password and the current six-digit code to confirm. Existing sessions will be signed out.</p>{passwordField}{otpField}<button className="primary-button" disabled={busy}>Confirm Setup</button><button type="button" className="secondary-button" onClick={()=>{setSetup(null);setPassword('');setOtp('');}}>Cancel Setup</button></form>:<form onSubmit={start} style={{display:'grid',gap:10}}><p>Two-Step Verification: Not Enabled</p>{passwordField}<button className="primary-button" disabled={busy}>Set Up Authenticator</button></form>):<p>Enrollment is disabled until all Pioneer sign-in clients are ready.</p>}
 </div>;
}
