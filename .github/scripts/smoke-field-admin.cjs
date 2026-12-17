const { chromium } = require('playwright');
const { spawn } = require('node:child_process');

const origin='http://127.0.0.1:4173';
const bu='11111111-1111-4111-8111-111111111111';
const employee='22222222-2222-4222-8222-222222222222';
const job='33333333-3333-4333-8333-333333333333';
const report='44444444-4444-4444-8444-444444444444';
const headers={'content-type':'application/json','access-control-allow-origin':origin,
 'access-control-allow-credentials':'true',
 'access-control-allow-methods':'GET,POST,PATCH,PUT,OPTIONS',
 'access-control-allow-headers':'Content-Type'};
const workOrder={id:job,workOrderNumber:'POS-001',title:'Driveway Snow Removal',
 status:'scheduled',assignedEmployeeId:employee,scheduledStart:'2026-12-01T03:00:00Z'};
async function run(){
 const server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4173'],
  {stdio:['ignore','pipe','pipe']});
 let browser=null;
 try{
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
  const page=await browser.newPage();
  const errors=[];
  let approvals=0,shiftCreates=0,routeCreates=0,timeApprovals=0;
 let timeEntryStatus='submitted';
 let payrollStatus=null,rateSaves=0,payrollPosts=0,payrollApprovals=0,payrollCreates=0;
 let nativePhase=null,nativePrepares=0,nativeApprovals=0,nativeVoids=0,nativeRules=[];
 let recordedPayments=[],externalRecords=[],filingPacket=null;
 let taxPhase=null,taxPrepares=0,taxApprovals=0,taxElections=[],taxOpenings=[],taxInputs=null;
 const taxCalcId='18181818-1818-4181-8181-181818181818';
 const nativeCalcId='16161616-1616-4161-8161-161616161616';
 let providerPhase=null,providerSubmissions=0,providerImports=0,providerRef=null;
 let providerRows=[];
 const providerBatchId='88888811-1111-4111-8111-111111111111';
 const providerDetails=()=>({
   id:providerBatchId,runId:payrollId,providerName:'Example Payroll Provider',
   status:providerPhase,externalReference:providerRef,
   submittedOn:providerRef?'2026-10-10':null,
   expectedEmployeeCount:1,sourceGrossCents:13500,
   providerGrossCents:providerRows.length?providerRows[0].grossCents:null,
   providerNetCents:providerRows.length?providerRows[0].netCents:null,
   providerDeductionsCents:providerRows.length?
     providerRows[0].grossCents-providerRows[0].netCents:null,
   periodStart:'2026-09-28',periodEnd:'2026-10-05',
   sourceLines:[{employeeId:employee,employeeName:'Worker One',
     regularSeconds:13500,overtimeSeconds:0,
     regularCents:13500,overtimeCents:0,grossCents:13500}],
   results:providerRows.map(x=>({...x,employeeName:'Worker One'})),
   events:[{action:'prepared',createdAt:'2026-10-09T00:00:00Z'}],
 });
 let rateHourlyCents=3600,rateEffectiveOn='2026-09-28';
 let adjustmentId=0,adjustmentPosted=0,adjustmentReversed=0;
 const adjustmentList=[];
 const makeAdjustment=(data)=>({
   id:'a000000'+String(++adjustmentId)+'-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
   employeeId:employee,employeeName:'Worker One',
   category:data.category,amountCents:data.amountCents,
   serviceDate:data.serviceDate,description:data.description,
   sourcePayrollRunId:data.sourcePayrollRunId,
   status:'draft',reversesAdjustmentId:null,reversedById:null,journalEntryId:null,
 });
 const payrollId='77777777-7777-4777-8777-777777777777';
 const expenseId='88888888-8888-4888-8888-888888888888';
 const liabilityId='99999999-9999-4999-8999-999999999999';
 const nativeDetails=()=>({
  id:nativeCalcId,runId:payrollId,
  status:nativePhase,periodStart:'2026-09-28',periodEnd:'2026-10-05',
  payrollRunStatus:payrollStatus,regularCents:13500,overtimeCents:0,
  wageAdjustmentsCents:0,grossWagesCents:13500,reimbursementCents:0,
  voluntaryDeductionsCents:nativeRules.length?1500:0,employeeCount:1,
  taxWithholdingCents:null,netPayCents:null,
  canFinalize:false,
  lines:[{employeeId:employee,employeeName:'Worker One',
    regularSeconds:13500,overtimeSeconds:0,regularCents:13500,overtimeCents:0,
    adjustmentCents:0,grossCents:13500,
    voluntaryDeductionCents:nativeRules.length?1500:0,reimbursementCents:0,
    deductionDetails:nativeRules.map(r=>({ruleId:r.id,code:r.deductionCode,
      label:r.label,amountCents:r.amountCents})),adjustmentDetails:[]}],
  events:[{action:'prepared',createdAt:'2026-10-10T10:00:00Z'}],
 });
 const taxDetails=()=>({
  id:taxCalcId,runId:payrollId,businessUnitId:bu,
  status:taxPhase,taxRuleVersion:'2026-federal-ohio-aug-toledo-v2',
  payDate:taxInputs?.payDate||null,employerTaxSettings:taxInputs?.employerTaxes||null,
  periodStart:'2026-09-28',periodEnd:'2026-10-05',
  grossCents:13500,federalIncomeCents:0,ohioIncomeCents:196,
  toledoIncomeCents:338,schoolIncomeCents:0,
  socialSecurityCents:837,medicareCents:196,additionalMedicareCents:0,
  totalWithholdingCents:1567,voluntaryDeductionsCents:1500,
  reimbursementCents:0,projectedNetCents:10433,
  employerSocialSecurityCents:837,employerMedicareCents:196,
  employerOtherTaxStatus:'calculated_from_verified_rates',employerFutaCents:81,employerOhioUiCents:385,employeeCount:1,
  projectedNetIsFinal:false,canDisburse:false,
  lines:[{employeeId:employee,employeeName:'Worker One',
   grossCents:13500,federalIncomeCents:0,ohioIncomeCents:196,
   toledoIncomeCents:338,schoolIncomeCents:0,socialSecurityCents:837,
   medicareCents:196,additionalMedicareCents:0,totalWithholdingCents:1567,
   voluntaryDeductionsCents:1500,reimbursementCents:0,projectedNetCents:10433}],
  events:[{action:'prepared',createdAt:'2026-10-10T10:00:00Z'}],
 });
 const currentPayroll=()=>({
   id:payrollId,businessUnitId:bu,status:payrollStatus,periodStart:'2026-09-28',
   periodEnd:'2026-10-05',grossCents:13500,regularSeconds:13500,
   overtimeSeconds:0,expenseAccountId:expenseId,payableAccountId:liabilityId,
   journalEntryId:payrollStatus==='posted'?'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaaaa':null,
   employees:[{employeeId:employee,employeeName:'Worker One',regularSeconds:13500,
     overtimeSeconds:0,grossCents:13500}],
   lines:[{id:'bbbbaaaa-bbbb-4bbb-8bbb-bbbbbbbbbbbb',employeeId:employee,
     employeeName:'Worker One',timeEntryId:'66666666-6666-4666-8666-666666666666',
     clockInAt:'2026-10-09T22:00:00Z',clockOutAt:'2026-10-10T02:00:00Z',
     hourlyCents:3600,regularSeconds:13500,overtimeSeconds:0,
     regularCents:13500,overtimeCents:0,grossCents:13500}],
 });
  let annualPacket=null;
  page.on('pageerror',e=>errors.push(e.stack||e.message));
  await page.route('https://api.pioneerlegacyworks.com/**',async route=>{
   const request=route.request(),path=new URL(request.url()).pathname;
   if(request.method()==='OPTIONS'){await route.fulfill({status:204,headers});return;}
   let response={data:[]};
   if(path==='/api/auth/me')response={data:{
     user:{id:'55555555-5555-4555-8555-555555555555',email:'manager@example.test',displayName:'Test Manager'},
     access:[{role:{key:'business_admin'},permissions:['work_orders.read','work_orders.write',
       'employees.read','employees.write','scheduling.read','scheduling.write']}]}};
   else if(path==='/api/admin/business-units')response={data:[{id:bu,name:'Pioneer Outdoor Services'}]};
   else if(path.includes('/field/reports/')&&path.endsWith('/review')){approvals++;response={data:{id:report,status:'approved'}};}
   else if(path.endsWith('/field/reports'))response={data:[{
     id:report,workOrderId:job,workOrderNumber:'POS-001',jobTitle:'Driveway Snow Removal',
     employeeName:'Worker One',status:'submitted',saltApplied:true,saltAmountLbs:2.5,
     completionNotes:'Driveway cleared',issueNotes:null,submittedAt:'2026-12-01T05:00:00Z'
   }]};
   else if(path.endsWith('/photos'))response={data:[]};
   else if(path.endsWith('/payroll/rates')){
     if(request.method()==='POST'){
       const input=JSON.parse(request.postData()||'{}');
       if(input.employeeId!==employee)throw new Error('Wrong employee in hourly rate save');
       rateSaves++;rateHourlyCents=input.hourlyCents;rateEffectiveOn=input.effectiveOn;
     }
     response={data:rateSaves?[{id:'rate',employeeId:employee,employeeName:'Worker One',
       effectiveOn:rateEffectiveOn,hourlyCents:rateHourlyCents,overtimeMultiplierBps:15000}]:[]};
   }
   else if(path.endsWith('/payroll/accounts')){
     response={data:[{id:expenseId,code:'6200',name:'Gross Wage Expense',type:'expense',suggested:true},
       {id:liabilityId,code:'2150',name:'Gross Wages Payable',type:'liability',suggested:true},
       {id:'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbbbb',code:'6210',name:'Employee Reimbursement Expenses',type:'expense',suggested:true},
       {id:'ccccccc1-cccc-4ccc-8ccc-cccccccccccc',code:'2160',name:'Employee Reimbursements Payable',type:'liability',suggested:true}]};
   }
   else if(path.endsWith('/payroll/labor-costs'))response={data:[]};
   else if(path.endsWith('/payroll/filings/context'))response={data:{employerName:'Test Employer',units:[{name:'Pioneer Outdoor Services'}],paymentCount:1,deposits:[]}};
   else if(path.endsWith('/payroll/filings')){
    if(request.method()==='POST'){
     const input=JSON.parse(request.postData());
     if(!input.allWagesIncluded||!input.depositsReconciled||input.ein!=='123456789')throw new Error('Filing must retain employer and reconciliation inputs');
     filingPacket={id:'filing-one',year:input.year,tax_year:input.year,quarter:input.quarter,employerName:'Test Employer',status:'draft',stale:false,periodClosed:false,blockers:[],inputs:input,
      created_at:'2026-10-12T12:00:00Z',figures:{lines:{line2:13500,line3:0,line5e:2066,line7:0,line12:2066,line13:0,line14:2066,line15:0},monthly:[{month:'2026-10',federalLiability:2066,ohio:196,toledo:338,districts:{}}],withholdingByPayday:{'2026-10-09':{ohio:196,toledo:338,districts:{}}}},externalRecords:[],annualNote:'Annual returns are not generated.',stateLocalNote:'Worksheet only.'};
     response={data:filingPacket};
    }else response={data:filingPacket?[filingPacket]:[]};
   }
   else if(path.endsWith('/payroll/filings/filing-one'))response={data:filingPacket};
   else if(path.endsWith('/payroll/annual/context'))response={data:{year:2026,employerName:'Test Employer',paymentCount:1,persons:[{personKey:employee,name:'Worker One',overtimeGross:0}]}};
   else if(path.endsWith('/payroll/annual')){
    if(request.method()==='POST'){
     const input=JSON.parse(request.postData());if(!input.allWagesIncluded||!input.ordinaryOhioToledoPayroll||!input.identityAndWageClassificationVerified||input.year!==2026)throw Error('Annual worksheet lacks required attestations');
     const w3={box1:13500,box2:0,box3:13500,box4:837,box5:13500,box6:196,box16:13500,box17:196,toledoWages:13500,toledoTax:338};
     annualPacket={id:'annual-one',year:2026,tax_year:2026,employerName:'Test Employer',status:'draft',stale:false,periodClosed:false,blockers:[],created_at:'2026-10-12T12:00:00Z',conditions:'Not an official return.',scope:'Ordinary payroll',figures:{w3,people:[{personKey:employee,name:'Worker One',boxes:w3,districts:{},qualifiedOvertimeCents:0,futaWages:13500,ohioUiWages:13500}],qualifiedOvertimeTotalCents:0,futa:{taxableWages:13500,taxAtFullCreditCents:81},quarters:[{quarter:4,gross:13500}]},futaRecordedDepositCents:0};
     response={data:annualPacket};
    }else response={data:annualPacket?[annualPacket]:[]};
   }
   else if(path.endsWith('/payroll/annual/annual-one'))response={data:annualPacket};
   else if(path.endsWith('/payroll/payments'))response={data:recordedPayments};
   else if(path.endsWith('/payroll/tax/external-records')){
    if(request.method()==='POST'){
     const d=JSON.parse(request.postData());
     if(!d.externallyCompleted||d.amountCents!==1234)throw new Error('External tax record lacks evidence or correct amount');
     externalRecords.push({id:'tax-record',kind:d.kind,authority:d.authority,form_name:d.formName,
      period_start:d.periodStart,period_end:d.periodEnd,completed_on:d.completedOn,amount_cents:d.amountCents,
      confirmation_reference:d.confirmationReference,evidence_reference:d.evidenceReference});
    }
    response={data:externalRecords};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/payments')){
    const d=JSON.parse(request.postData());
    if(d.netPaidCents!==10433||d.independentlyVerifiedGrossCents!==13500||!d.paymentCompleted||
      d.statementDelivery!=='print_and_deliver'||d.employeeId!==employee||d.payDate!=='2026-10-09')throw new Error('Payment input does not match approved payroll');
    recordedPayments.push({id:'payment-one',runId:payrollId,employeeId:employee,payDate:d.payDate,
     method:d.method,reference:d.reference,netPaidCents:d.netPaidCents,status:'recorded_paid',
     statement:{employeeName:'Worker One',employeeAddress:d.employeeAddress}});
    response={data:recordedPayments[0]};
   }
   else if(path.endsWith('/payroll/payments/payment-one/settlement')){
    if(request.method()==='POST'){
     const d=JSON.parse(request.postData());
     if(!d.verifiedAccounts||!d.verifiedNotAlreadyPosted||d.accounts.cash!=='cash-account'||d.accounts.federalPayrollTax!=='tax-account'||d.evidenceReference.length<12)throw new Error('Settlement missing verified accounts or evidence');
     recordedPayments[0].booksSettlementStatus='posted';
     response={data:{journalId:'settlement-journal',status:'posted',bankTransferInitiated:false}};
    }else response={data:{employeeName:'Worker One',payDate:'2026-10-09',canPost:!recordedPayments[0].booksSettlementStatus,blockers:[],lines:[
     {role:'grossWagesPayable',label:'Release accrued gross wages',fixedAccountId:liabilityId,accountType:'liability',debitCents:13500,creditCents:0},
     {role:'cash',label:'Actual net wages paid',accountType:'asset',debitCents:0,creditCents:10433},
     {role:'federalPayrollTax',label:'Federal income, Social Security and Medicare payable',accountType:'liability',debitCents:0,creditCents:3067}],
     accounts:[{id:liabilityId,code:'2150',name:'Gross Wages Payable',accountType:'liability'},{id:'cash-account',code:'1010',name:'Payroll Cash',accountType:'asset'},{id:'tax-account',code:'2160',name:'Tax Liability',accountType:'liability'}]}};
   }
   else if(path.endsWith('/payroll/payments/payment-one/statement'))response={data:{filename:'pay-statement.html',html:'<!doctype html><h1>Pay Statement</h1>'}};
   else if(path.endsWith('/payroll/tax/elections')){
     if(request.method()==='POST'){
       const input=JSON.parse(request.postData()||'{}');
       if(input.w4FormYear!==2026||!input.signedFederalW4OnFile||!input.signedOhioIt4OnFile||
         !input.verifiedSchoolDistrict||!input.toledoWorkplaceConfirmed)
         throw new Error('Unverified tax election was submitted');
       taxElections.push({id:'19191919-1919-4191-8191-191919191919',
         employeeName:'Worker One',...input});
     }
     response={data:taxElections};
   }
   else if(path.endsWith('/payroll/tax/calculations'))
     response={data:taxPhase?[taxDetails()]:[]};
   else if(path.endsWith('/payroll/runs/'+payrollId+'/tax/known-wages')){
     response={data:[{employeeId:employee,payDate:'2026-10-09',knownRecordedGrossCents:0,hasLaterPayments:false,reviewRequired:true,priorSocialSecurityWagesCents:0,priorMedicareWagesCents:0,priorFutaWagesCents:0,priorOhioUiWagesCents:0}]};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/tax/openings')){
     if(request.method()==='POST'){
       const input=JSON.parse(request.postData()||'{}');
       if(!input.verifiedFromPayrollRecords||!input.legalEmployerOnly||input.payDate!=='2026-10-09'||
         input.priorFutaWagesCents!==0||input.priorOhioUiWagesCents!==0)
         throw new Error('Prior wage evidence must include actual payday, employer scope and all four wage bases');
       taxOpenings.push({id:'20202020-2020-4202-8202-202020202020',
        employeeName:'Worker One',current:true,...input});
     }
     response={data:taxOpenings};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/tax/prepare')){
     if(!taxElections.length||!taxOpenings.length)
       throw new Error('Tax estimate prepared without signed elections and YTD records');
     taxInputs=JSON.parse(request.postData()||'{}');
     if(taxInputs.payDate!=='2026-10-09'||!taxInputs.regularPayrollVerified||
       !taxInputs.employerTaxes?.verified||taxInputs.employerTaxes.ohioUiRateBps!==285||
       taxInputs.employerTaxes.futaEffectiveRateBps!==60||
       taxInputs.employerTaxes.recordReference.length<12)
       throw new Error('Withholding draft omitted payday or verified employer tax settings');
     taxPhase='draft';taxPrepares++;response={data:taxDetails()};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/tax/approve')){
     if(taxPhase!=='draft')throw new Error('Tax estimate must be a draft before approval');
     taxPhase='approved';taxApprovals++;response={data:taxDetails()};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/tax/void')){
     taxPhase='void';response={data:taxDetails()};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/tax'))
     response={data:taxDetails()};
   else if(path.endsWith('/payroll/native/calculations'))
     response={data:nativePhase?[nativeDetails()]:[]};
   else if(path.endsWith('/payroll/native/deductions')){
     if(request.method()==='POST'){
       const data=JSON.parse(request.postData()||'{}');
       nativeRules.unshift({id:'17171717-1717-4171-8171-171717171717',
         employeeName:'Worker One',...data});
     }
     response={data:nativeRules};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/native/prepare')){
     nativePhase='draft';nativePrepares++;
     response={data:nativeDetails()};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/native/approve')){
     if(nativePhase!=='draft')throw new Error('Native payroll not draft');
     nativePhase='approved';nativeApprovals++;response={data:nativeDetails()};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/native/void')){
     nativePhase='void';nativeVoids++;response={data:nativeDetails()};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/native'))
     response={data:nativeDetails()};
   else if(path.endsWith('/payroll/provider-batches'))
     response={data:providerPhase?[providerDetails()]:[]};
   else if(path.endsWith('/payroll/runs/'+payrollId+'/provider/prepare')){
     providerPhase='prepared';response={data:providerDetails()};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/provider/export')){
     await route.fulfill({status:200,headers:{...headers,'content-type':'text/csv; charset=utf-8'},
       body:'"employeeId","regularSeconds"\r\n"'+employee+'","13500"\r\n'});
     return;
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/provider/submitted')){
     const posted=JSON.parse(request.postData()||'{}');
     if(providerRef)throw new Error('Duplicate external provider submission');
     providerSubmissions++;providerRef=posted.externalReference;
     providerPhase='submitted';response={data:providerDetails()};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/provider/import')){
     const posted=JSON.parse(request.postData()||'{}');
     providerImports++;providerRows=posted.rows;
     providerPhase='imported';response={data:providerDetails()};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/provider'))
     response={data:providerDetails()};

   else if(path.endsWith('/payroll/adjustments')){
     if(request.method()==='POST'){
       const details=JSON.parse(request.postData()||'{}');
       const x=makeAdjustment(details);adjustmentList.unshift(x);
       response={data:x};
     }else response={data:adjustmentList};
   }
   else if(path.includes('/payroll/adjustments/')){
     const segments=path.split('/');
     const action=segments.at(-1);
     const id=segments.at(-2);
     const row=adjustmentList.find(x=>x.id===id);
     if(action==='approve'&&row){row.status='approved';response={data:{id,status:'approved'}};}
     else if(action==='post'&&row){
       row.status='posted';row.journalEntryId='d0000001-dddd-4ddd-8ddd-dddddddddddd';
       adjustmentPosted++;response={data:{id,status:'posted',journalEntryId:row.journalEntryId}};
     }else if(action==='reverse'&&row){
       const input=JSON.parse(request.postData()||'{}');
       const rev=makeAdjustment({...row,amountCents:-row.amountCents,
         description:input.reason});
       rev.status='posted';rev.reversesAdjustmentId=row.id;
       row.reversedById=rev.id;adjustmentList.unshift(rev);
       adjustmentReversed++;response={data:rev};
     }else if(action==='events')response={data:[{action:'created',createdAt:'2026-10-09T00:00:00Z',detail:{}}]};
     else if(action==='void'&&row){row.status='void';response={data:{id,status:'void'}};}
   }

   else if(path.endsWith('/payroll/runs')){
     if(request.method()==='POST'){payrollCreates++;payrollStatus='draft';
       response={data:{id:payrollId,status:'draft',grossCents:13500,lineCount:1}};}
     else response={data:payrollStatus?[currentPayroll()]:[]};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId))response={data:currentPayroll()};
   else if(path.endsWith('/payroll/runs/'+payrollId+'/approve')){
     payrollApprovals++;payrollStatus='approved';response={data:{id:payrollId,status:'approved'}};
   }
   else if(path.endsWith('/payroll/runs/'+payrollId+'/post')){
     payrollPosts++;payrollStatus='posted';response={data:{id:payrollId,status:'posted',
       grossCents:13500,journalEntryId:currentPayroll().journalEntryId}};
   }

   else if(path.endsWith('/field/shifts')){
     if(request.method()==='POST')shiftCreates++;
     response={data:[]};
   }else if(path.endsWith('/field/routes')){
     if(request.method()==='POST')routeCreates++;
     response={data:[]};
   }else if(path.endsWith('/field/time')){
     const entry={id:'66666666-6666-4666-8666-666666666666',
       employeeId:employee,employeeName:'Worker One',
       clockInAt:'2026-10-09T22:00:00.000Z',
       clockOutAt:'2026-10-10T02:00:00.000Z',
       reviewStatus:timeEntryStatus,reviewNotes:null,correctedAt:null,
       paidBreakSeconds:0,unpaidBreakSeconds:900,workedSeconds:13500,
       workedHours:3.75,missedClockOut:false,isOpen:false};
     response={data:{weekStart:'2026-10-05',timeZone:'America/Detroit',
       entries:[entry],summary:{totalHours:3.75,approvedHours:timeEntryStatus==='approved'?3.75:0,
         pendingHours:timeEntryStatus==='approved'?0:3.75},
       employeeSummaries:[{employeeId:employee,employeeName:'Worker One',
         totalHours:3.75,approvedHours:timeEntryStatus==='approved'?3.75:0,
         pendingHours:timeEntryStatus==='approved'?0:3.75,pendingCount:timeEntryStatus==='approved'?0:1}],
       missedClockOuts:[]}};
   }else if(path.includes('/field/time/entries/')&&path.endsWith('/review')){
     timeApprovals++;
     const values=JSON.parse(request.postData()||'{}');
     if(values.decision!=='approve')throw new Error('Unexpected review decision');
     timeEntryStatus='approved';response={data:{id:'66666666-6666-4666-8666-666666666666',reviewStatus:'approved'}};
   }else if(path.endsWith('/field/availability'))response={data:[{id:'s1',weekday:5,
     startTime:'20:00:00',endTime:'06:00:00',available:true,employeeName:'Worker One'}]};
   else if(path.endsWith('/employees'))response={data:[{id:employee,displayName:'Worker One',status:'active'}]};
   else if(path.endsWith('/work-orders'))response={data:[workOrder]};
   await route.fulfill({status:200,headers,body:JSON.stringify(response)});
  });
  await page.goto(origin+'/field',{waitUntil:'domcontentloaded'});
  await page.getByRole('heading',{name:'Field Operations'}).waitFor({timeout:10000});
  await page.getByText('Driveway cleared').waitFor({timeout:10000});
  console.log('PASS: Admin Field Operations reports loaded');
  await page.getByRole('button',{name:'Approve Work'}).click();
  await page.getByText('Report approved.').waitFor({timeout:10000});
  if(approvals!==1)throw new Error('Approval request missing');
  console.log('PASS: Manager approved work');
  await page.getByRole('tab',{name:'Shift Offers'}).click();
  await page.getByLabel('Shift Title').fill('Overnight Snow Shift');
  await page.getByLabel('Starts',{exact:true}).fill('2026-12-01T20:00');
  await page.getByLabel('Ends',{exact:true}).fill('2026-12-02T06:00');
  await page.getByRole('button',{name:'Create Shift'}).click();
  await page.getByText('Shift created.').waitFor({timeout:10000});
  if(shiftCreates!==1)throw new Error('Shift creation request missing');
  console.log('PASS: Manager created shift');
  await page.getByRole('tab',{name:'Routes & Crews'}).click();
  await page.getByLabel('Route Name').fill('North Toledo Overnight');
  await page.getByRole('button',{name:'Create Route'}).click();
  await page.getByText('Crew route saved.').waitFor({timeout:10000});
  if(routeCreates!==1)throw new Error('Route creation request missing');
  console.log('PASS: Manager created route');
  await page.getByRole('tab',{name:'Availability'}).click();
  await page.getByText('Friday').waitFor({timeout:10000});
  console.log('PASS: Manager viewed overnight availability');
  if(await page.getByRole('tab',{name:'Hours & Timesheets'}).count())
    throw new Error('Field Operations still contains the retired Hours tab');
  if(await page.getByRole('tab',{name:'Payroll & Books'}).count())
    throw new Error('Field Operations still contains the retired Payroll tab');
  await page.getByRole('link',{name:'Payroll',exact:true}).click();
  await page.getByRole('heading',{name:'Payroll',exact:true}).waitFor({timeout:10000});
  await page.getByRole('link',{name:'Hours & Timesheets'}).waitFor({timeout:10000});
  if(!page.url().includes('/payroll/hours'))
    throw new Error('Payroll sidebar did not open the Hours workspace');
  console.log('PASS: Payroll has its own sidebar navigation and separate Hours section');
  await page.getByText('Worked:',{exact:false}).first().waitFor({timeout:10000});
  await page.getByRole('button',{name:'Approve Hours'}).click();
  await page.getByText('Hours approved.').waitFor({timeout:10000});
  if(timeApprovals!==1)throw new Error('Manager approval did not reach the time API');
  console.log('PASS: Manager reviewed and approved timesheet hours');

  page.on('dialog',dialog=>dialog.accept());
  await page.getByRole('link',{name:'Pay Registers'}).click();
  await page.getByRole('heading',{name:'Payroll & Pioneer Books'}).waitFor({timeout:10000});
  await page.getByRole('link',{name:'Pay Rates',exact:true}).click();
  await page.getByRole('combobox',{name:'Employee',exact:true}).selectOption(employee);
  await page.getByRole('spinbutton',{name:'Hourly Rate ($)'}).fill('36');
  await page.getByRole('button',{name:'Save Hourly Rate'}).click();
  await page.getByText('Rate update completed.').waitFor({timeout:10000});
  if(rateSaves!==1)throw new Error('Missing hourly pay-rate request');
  await page.getByRole('link',{name:'Pay Registers'}).click();
  await page.getByRole('button',{name:'Prepare Draft Register'}).click();
  await page.getByText('Payroll draft completed.').waitFor({timeout:10000});
  if(payrollCreates!==1)throw new Error('No draft payroll register created');
  await page.getByRole('button',{name:'Approve Register'}).click();
  await page.getByText('Payroll approval completed.').waitFor({timeout:10000});
  if(payrollApprovals!==1)throw new Error('Manager did not approve payroll');
  await page.getByRole('button',{name:'Post Unpaid Wages to Books'}).click();
  await page.getByText('Books payroll posting completed.').waitFor({timeout:10000});
  if(payrollPosts!==1)throw new Error('Payroll journal was not posted');
  console.log('PASS: Admin payroll rate, register approval and unpaid wage posting');
  await page.getByRole('link',{name:'Payroll Provider (Legacy)'}).click();
  await page.getByRole('heading',{name:'Payroll Provider Handoff'}).waitFor({timeout:10000});
  await page.getByRole('combobox',{name:'Provider payroll register'}).selectOption(payrollId);
  await page.getByRole('textbox',{name:'Provider Name'}).fill('Example Payroll Provider');
  await page.getByRole('button',{name:'Prepare Provider Export'}).click();
  await page.getByText('Provider export prepared completed.').waitFor({timeout:10000});
  const firstDownload=page.waitForEvent('download',{timeout:10000});
  await page.getByRole('button',{name:'Download Approved Hours & Gross CSV'}).click();
  const exported=await firstDownload;
  if(!exported.suggestedFilename().includes('pioneer-payroll-provider'))
    throw new Error('Provider payroll export CSV was not downloaded');
  await page.getByText('Payroll CSV downloaded completed.',{exact:true}).waitFor({timeout:10000});
  await page.getByRole('textbox',{name:'Provider Reference'}).fill('EXTERNAL-PAY-001');
  await page.getByRole('button',{name:'Mark Externally Submitted'}).click();
  await page.getByText('External submission recorded completed.').waitFor({timeout:10000});
  if(providerSubmissions!==1||providerRef!=='EXTERNAL-PAY-001')
    throw new Error('External provider submission was not recorded exactly once');
  const templateDownload=page.waitForEvent('download',{timeout:10000});
  await page.getByRole('button',{name:'Download Results CSV Template'}).click();
  await templateDownload;
  const providerCSV=[
    'employeeId,grossCents,federalWithholdingCents,stateWithholdingCents,socialSecurityCents,medicareCents,otherDeductionsCents,netCents,paymentStatus,paidOn,statementReference',
    employee+',13500,1000,500,800,200,0,11000,paid,2026-10-10,STATEMENT-001',
  ].join('\r\n');
  await page.getByLabel('Completed Provider Results CSV').setInputFiles({
    name:'external-results.csv',mimeType:'text/csv',buffer:Buffer.from(providerCSV),
  });
  await page.getByText('Provider Results Preview',{exact:false}).waitFor({timeout:10000});
  await page.getByText('$110.00',{exact:true}).first().waitFor({timeout:10000});
  await page.getByText('I verified these figures against an actual external payroll provider report.',{exact:false}).click();
  await page.getByRole('button',{name:'Import Provider Results Once'}).click();
  await page.getByText('Provider results imported completed.').waitFor({timeout:10000});
  if(providerImports!==1||providerRows.length!==1||providerRows[0].netCents!==11000)
    throw new Error('Provider CSV was not imported with correct withheld and net amounts');
  await page.getByText('Books reconciliation pending.',{exact:false}).waitFor({timeout:10000});
  console.log('PASS: external payroll CSV export, submission reference, final results import and no Books settlement');

  await page.getByRole('link',{name:'Adjustments'}).click();
  await page.getByRole('heading',{name:'Create Payroll Adjustment'}).waitFor({timeout:10000});
  await page.locator('.payroll-adjustment-form select').nth(0).selectOption(employee);
  await page.locator('.payroll-adjustment-form select').nth(1).selectOption('bonus');
  await page.locator('.payroll-adjustment-form input[type=number]').fill('50.00');
  await page.locator('.payroll-adjustment-form textarea').fill('Bonus for completing overnight snow work');
  await page.getByRole('button',{name:'Create Draft Adjustment'}).click();
  await page.getByText('Adjustment created completed.').waitFor({timeout:10000});
  await page.getByRole('button',{name:'Approve Adjustment'}).click();
  await page.getByText('Adjustment approved completed.').waitFor({timeout:10000});
  await page.getByRole('button',{name:'Post to Pioneer Books'}).click();
  await page.getByText('Adjustment posted completed.').waitFor({timeout:10000});
  if(adjustmentPosted!==1)throw new Error('Bonus was not posted');
  await page.getByRole('button',{name:'Reverse Posted Adjustment'}).click();
  await page.getByPlaceholder('Why is this posted adjustment being reversed?').fill(
    'Manager approved reversal due to duplicate compensation');
  await page.getByRole('button',{name:'Create Reversal Journal'}).click();
  await page.getByText('Adjustment reversed completed.').waitFor({timeout:10000});
  if(adjustmentReversed!==1)throw new Error('Adjustment reversal failed');
  console.log('PASS: Admin adjustment create, approve, wage accrual and append-only reversal');
  await page.getByRole('link',{name:'Native Payroll'}).click();
  await page.getByRole('heading',{name:'Native Payroll Calculation Engine'}).waitFor({timeout:10000});
  await page.getByRole('combobox',{name:'Native payroll source'}).selectOption(payrollId);
  await page.getByRole('combobox',{name:'Employee',exact:true}).selectOption(employee);
  await page.getByRole('textbox',{name:'Code'}).fill('uniforms');
  await page.getByRole('textbox',{name:'Deduction Label'}).fill('Uniform purchase repayment');
  await page.getByRole('spinbutton',{name:'Amount Per Pay Period ($)'}).fill('15.00');
  await page.getByRole('checkbox',{name:'I have documented this employee’s authorization for this voluntary deduction.'}).check();
  await page.getByRole('textbox',{name:'Authorization Note'}).fill(
    'Employee signed authorization retained in personnel records.');
  await page.getByRole('button',{name:'Save Effective-Dated Deduction Rule'}).click();
  await page.getByText('Deduction rule saved completed.').waitFor({timeout:10000});
  if(nativeRules.length!==1||nativeRules[0].amountCents!==1500)
    throw new Error('Native deduction rule was not saved in whole cents');
  await page.getByRole('button',{name:'Prepare Native Earnings Draft'}).click();
  await page.getByText('Native draft prepared completed.').waitFor({timeout:10000});
  await page.getByText('Not calculated',{exact:true}).first().waitFor({timeout:10000});
  await page.getByRole('button',{name:'Approve Calculation Snapshot'}).click();
  await page.getByText('Native calculation approved completed.').waitFor({timeout:10000});
  await page.getByText('Approved internal snapshot — locked.',{exact:false}).waitFor({timeout:10000});
  if(nativePrepares!==1||nativeApprovals!==1||nativeVoids!==0)
    throw new Error('Native earnings preview did not move from draft to approval');
  if(payrollPosts!==1)throw new Error('Native payroll must not post a second Books journal');
  console.log('PASS: internal native earnings, voluntary deductions, approval and disabled tax/payment finalization');
  await page.getByRole('link',{name:'Tax Withholding'}).click();
  await page.getByRole('heading',{name:'Payroll Tax Withholding'}).waitFor({timeout:10000});
  await page.getByRole('combobox',{name:'Tax payroll register'}).selectOption(payrollId);
  await page.getByLabel('Actual Pay Date',{exact:true}).fill('2026-10-09');
  await page.locator('.payroll-tax-form').first().getByRole('combobox',{name:'Employee'}).selectOption(employee);
  await page.getByLabel('Tax Election Effective Date').fill('2026-09-28');
  await page.getByLabel('Signed W-4 Form Year').fill('2026');
  await page.getByLabel('Ohio IT-4 Exemptions').fill('1');
  await page.getByRole('checkbox',{name:'Signed federal W-4 is on file',exact:false}).check();
  await page.getByRole('checkbox',{name:'Signed Ohio IT-4 is on file',exact:false}).check();
  await page.getByRole('checkbox',{name:"Employee's residential school district",exact:false}).check();
  await page.getByRole('checkbox',{name:"All taxable work included",exact:false}).check();
  await page.getByRole('textbox',{name:'W-4 / IT-4 Record Reference'}).fill(
    'Signed tax forms stored securely in personnel records');
  await page.getByRole('button',{name:'Save Verified Tax Election'}).click();
  await page.getByText('Signed-form tax election saved completed.').waitFor({timeout:10000});
  if(taxElections.length!==1||taxElections[0].ohioIt4Exemptions!==1)
    throw new Error('Signed tax-election form failed to save with correct Ohio exemptions');
  await page.locator('.payroll-tax-form').nth(1).getByRole('combobox',{name:'Employee'}).selectOption(employee);
  await page.getByRole('button',{name:'Load Known Paid Wage Minimums'}).click();
  await page.getByText('Known Pioneer-recorded wage minimums loaded.',{exact:false}).waitFor();
  await page.getByRole('checkbox',{name:'These are only this legal employer',exact:false}).check();
  await page.getByRole('checkbox',{name:'I reconciled all four prior wage totals against actual payroll records'}).check();
  await page.getByRole('textbox',{name:'Prior Wage Evidence Reference'}).fill(
    'Verified zero prior wages using payroll history');
  await page.getByRole('button',{name:'Save Verified Prior Wages'}).click();
  await page.getByText('Year-to-date wages verified completed.').waitFor({timeout:10000});
  if(taxOpenings.length!==1||taxOpenings[0].priorSocialSecurityWagesCents!==0)
    throw new Error('Prior wages not verified in tax calculation');
  if(!await page.getByRole('button',{name:'Prepare Withholding Draft'}).isDisabled())
    throw new Error('Tax draft should remain blocked until employer inputs and payroll review are complete');
  await page.getByLabel('Assigned Total Ohio UI Rate (%)',{exact:true}).fill('2.85');
  await page.getByLabel('Verified Effective FUTA Rate (%)',{exact:true}).fill('0.60');
  await page.getByLabel('Rate Notice and FUTA Credit Evidence Reference').fill(
    '2026 assigned Ohio UI notice and verified FUTA credit eligibility');
  await page.getByRole('checkbox',{name:"I verified the employer's assigned Ohio rate",exact:false}).check();
  await page.getByRole('checkbox',{name:'Ohio residents / Toledo work only',exact:false}).check();
  await page.getByRole('button',{name:'Prepare Withholding Draft'}).click();
  await page.getByText('Withholding draft prepared completed.').waitFor({timeout:10000});
  await page.getByText('Projected Net — Not Payable').waitFor({timeout:10000});
  await page.getByText('Employer FUTA',{exact:true}).waitFor({timeout:10000});
  await page.getByText('Employer Ohio UI',{exact:true}).waitFor({timeout:10000});
  if(await page.getByLabel('Actual Pay Date',{exact:true}).inputValue()!=='2026-10-09')
    throw new Error('Tax snapshot did not preserve the verified payday');
  await page.getByRole('button',{name:'Approve Tax Estimate — No Payment'}).click();
  await page.getByText('Withholding preview approved completed.').waitFor({timeout:10000});
  await page.getByText('Approved estimate — immutable.',{exact:false}).waitFor({timeout:10000});
  if(taxPrepares!==1||taxApprovals!==1||payrollPosts!==1)
    throw new Error('Tax review changed the underlying Books entry or failed approval');
  console.log('PASS: tax elections, verified prior wages, withholding preview and nonpayable locked approval');



  await page.getByRole('link',{name:'Employees',exact:true}).click();
  await page.getByRole('heading',{name:'Employees',exact:true}).waitFor({timeout:10000});
  await page.getByRole('button',{name:'Edit',exact:true}).click();
  await page.getByRole('heading',{name:'Hourly Pay Rate — Worker One'}).waitFor({timeout:10000});
  await page.getByText('$36.00/hr',{exact:true}).first().waitFor({timeout:10000});
  await page.getByRole('spinbutton',{name:'Employee hourly rate'}).fill('23.75');
  await page.getByRole('button',{name:'Save Hourly Rate'}).click();
  await page.getByText("Worker One's hourly rate saved.",{exact:true}).waitFor({timeout:10000});
  await page.getByRole('heading',{name:'Hourly Pay Rate — Worker One'}).waitFor({state:'hidden',timeout:10000});
  await page.getByRole('heading',{name:'Edit employee'}).waitFor({state:'hidden',timeout:10000});
  if(rateSaves!==2||rateHourlyCents!==2375)
    throw new Error('Admin employee profile failed to save the selected hourly wage');
  await page.getByRole('button',{name:'Edit',exact:true}).click();
  await page.getByRole('heading',{name:'Hourly Pay Rate — Worker One'}).waitFor({timeout:10000});
  await page.getByText('$23.75/hr',{exact:true}).first().waitFor({timeout:10000});
  await page.getByRole('button',{name:'Cancel',exact:true}).click();
  await page.getByRole('heading',{name:'Hourly Pay Rate — Worker One'}).waitFor({state:'hidden',timeout:10000});
  console.log('PASS: Admin profile rate persists after save, but the editor closes and can reopen');
  await page.getByRole('link',{name:'Payroll',exact:true}).click();
  await page.getByRole('link',{name:'Labor Costs'}).click();
  await page.getByRole('heading',{name:'Recorded Gross Labor by Job'}).waitFor({timeout:10000});
  await page.getByRole('link',{name:'Books Accounts'}).click();
  await page.getByRole('heading',{name:'Gross Wage Accounting'}).waitFor({timeout:10000});
  await page.reload({waitUntil:'domcontentloaded'});
  await page.getByRole('heading',{name:'Payroll',exact:true}).waitFor({timeout:10000});
  await page.getByRole('heading',{name:'Gross Wage Accounting'}).waitFor({timeout:10000});
  if(!page.url().endsWith('/payroll/accounts'))
    throw new Error('Payroll section URL was not retained across reload');
  console.log('PASS: Payroll labor and Books account sections have reloadable deep links');


  await page.getByRole('link',{name:'Payments & Statements'}).click();
  await page.getByRole('heading',{name:'Payments & Statements',exact:true}).waitFor();
  await page.getByLabel('Approved Payroll',{exact:true}).selectOption(payrollId);
  await page.getByLabel('Employee',{exact:true}).selectOption(employee);
  if(!await page.getByRole('button',{name:'Record Completed Payment',exact:true}).isDisabled())throw new Error('Unconfirmed payment allowed');
  await page.getByLabel('Unique Payment Reference').fill('CHECK-001');
  await page.getByLabel('Employee Statement Address').fill('123 Main Street, Toledo OH 43604');
  await page.getByLabel('Independently Verified Gross ($)',{exact:true}).fill('135.00');
  await page.getByLabel('Actual Net Paid ($)',{exact:true}).fill('104.33');
  await page.getByLabel('Gross Pay Review Reference').fill('Independent payroll reconciliation on file');
  await page.getByLabel('Payment Evidence Reference').fill('Issued check retained in payroll records');
  await page.getByLabel('The payment was completed',{exact:false}).check();
  await page.getByLabel('I will print and deliver',{exact:false}).check();
  await page.getByRole('button',{name:'Record Completed Payment',exact:true}).click();
  await page.getByText('This employee’s payment is already recorded',{exact:false}).waitFor();
  if(recordedPayments.length!==1||!await page.getByRole('button',{name:'Record Completed Payment',exact:true}).isDisabled())throw new Error('Duplicate payment UI protection missing');
  const downloading=page.waitForEvent('download');
  await page.getByRole('button',{name:'Download Printable Statement'}).click();
  if((await downloading).suggestedFilename()!=='pay-statement.html')throw new Error('Statement download failed');
  await page.getByRole('button',{name:'Review Books Settlement',exact:true}).click();
  await page.getByRole('heading',{name:'Review Books Settlement · Worker One'}).waitFor();
  if(!await page.getByRole('button',{name:'Post Reviewed Settlement to Books'}).isDisabled())throw new Error('Settlement permitted without account and review evidence');
  await page.getByLabel('Actual net wages paid',{exact:true}).selectOption('cash-account');
  await page.getByLabel('Federal income, Social Security and Medicare payable',{exact:true}).selectOption('tax-account');
  await page.getByLabel('I verified the actual payment account',{exact:false}).check();
  await page.getByLabel('I verified this payment and employer taxes',{exact:false}).check();
  await page.getByLabel('Reconciliation Evidence',{exact:true}).fill('Reviewed bank transaction and posted wage accrual');
  await page.getByRole('button',{name:'Post Reviewed Settlement to Books'}).click();
  await page.getByText('Books Settlement: Posted',{exact:false}).waitFor();
  if(recordedPayments[0].booksSettlementStatus!=='posted')throw new Error('Reviewed settlement not posted');
  await page.getByLabel('Activity',{exact:true}).selectOption('remittance');
  await page.getByLabel('Form or Tax Type').fill('941 Deposit');
  await page.getByLabel('Period Start',{exact:true}).fill('2026-10-01');
  await page.getByLabel('Period End',{exact:true}).fill('2026-10-09');
  await page.getByLabel('Completion Date').fill('2026-10-09');
  await page.getByLabel('Amount ($)',{exact:true}).fill('12.34');
  await page.getByLabel('Agency Confirmation Reference').fill('IRS-TEST-001');
  await page.getByLabel('Retained Evidence Reference').fill('Official test receipt retained in files');
  await page.getByLabel('I completed this activity outside Pioneer',{exact:false}).check();
  await page.getByRole('button',{name:'Record External Tax Activity'}).click();
  await page.getByText('External tax activity recorded.',{exact:false}).waitFor();
  if(externalRecords.length!==1)throw new Error('Tax evidence not saved');
  console.log('PASS: Payment confirmation, duplicate protection, printable statements, and external tax records');

  await page.getByRole('link',{name:'Tax Filing',exact:true}).click();
  await page.getByRole('heading',{name:'Tax Return Preparation'}).waitFor();
  await page.getByLabel('Employer EIN',{exact:true}).fill('123456789');
  await page.getByLabel('Prior Quarter Form 941 Line 12 ($)',{exact:true}).fill('0.00');
  for(const [name,value] of [['Employer Street Address','101 Test Street'],['Employer City','Toledo'],['Employer ZIP','43604'],['Authorized Signer Name','Test Owner'],['Signer Title','Owner'],['Daytime Phone','419-555-0100']])await page.getByLabel(name,{exact:true}).fill(value);
  if(!await page.getByRole('button',{name:'Prepare Filing Packet',exact:true}).isDisabled())throw new Error('Filing enabled without reconciliation');
  for(const name of ['All wages paid','This is ordinary cash','I verified that this employer','This is an original return','I reconciled the selected','I verified the employee count','If the return shows'])await page.getByLabel(name,{exact:false}).check();
  await page.getByLabel('Reconciliation Evidence Reference',{exact:true}).fill('Verified quarterly payroll and deposit reconciliation');
  await page.getByRole('button',{name:'Prepare Filing Packet',exact:true}).click();
  await page.getByText('The quarter is still open.',{exact:false}).waitFor();
  if(!await page.getByRole('button',{name:'Download Unsigned Form 941',exact:true}).isDisabled())throw new Error('Open-quarter official return download enabled');
  const worksheetDownload=page.waitForEvent('download');
  await page.getByRole('button',{name:'Download Preparation Worksheet',exact:true}).click();
  if(!(await worksheetDownload).suggestedFilename().endsWith('.csv'))throw new Error('Filing worksheet download failed');
  const annual=page.locator('section').filter({has:page.getByRole('heading',{name:'Annual Payroll Preparation',exact:true})}).last();
  await annual.getByRole('heading',{name:'Annual Payroll Preparation'}).waitFor();
  if(!await annual.getByRole('button',{name:'Prepare Annual Worksheet'}).isDisabled())throw Error('Annual packet enabled without verified inputs');
  for(const name of ['All paid wages','Ordinary Ohio-resident','Employee legal identity','Full FUTA credit'])await annual.getByLabel(name,{exact:false}).check();
  await annual.getByLabel('Review Evidence Reference',{exact:true}).fill('Reconciled annual payroll evidence');
  await annual.getByRole('button',{name:'Prepare Annual Worksheet'}).click();
  await annual.getByText('Year still open — planning draft only.').waitFor();
  if(!await annual.getByRole('button',{name:'Mark Reviewed',exact:true}).isDisabled())throw Error('Open annual year permitted review');
  const annualDownload=page.waitForEvent('download');await annual.getByRole('button',{name:'Download Annual CSV Worksheet',exact:true}).click();
  if(!(await annualDownload).suggestedFilename().endsWith('.csv'))throw new Error('Annual worksheet download failed');
  await page.getByLabel('Quarterly Tax Year').selectOption('2027');await page.getByLabel('Filing Quarter').selectOption('2');
  await page.getByText('Use the pay period including June 12',{exact:false}).waitFor();
  console.log('PASS: Annual worksheet attestations, draft review lock, CSV export and 2027 Q2 selection');
  await page.reload({waitUntil:'domcontentloaded'});
  await page.getByRole('heading',{name:'Tax Return Preparation'}).waitFor();
  if(!page.url().endsWith('/payroll/filings'))throw new Error('Filing deep link lost');
  console.log('PASS: employer filing preparation, reconciliation, open-quarter restriction and worksheet export');

  if(errors.length)throw new Error('Uncaught errors: '+errors.join('\n'));
  console.log('PASS: Admin field v0.2 authenticated smoke test');
 }finally{
  if(browser)await browser.close();
  server.kill('SIGTERM');
 }
}
run().then(()=>process.exit(0)).catch(e=>{console.error(e.stack);process.exit(1);});

