// Sandbox fixtures only; no Stripe calls or access grants.
function assess(x){
 if(!x||x.mode!=="sandbox"||x.verified!==true||x.ownerMatches!==true||x.currency!=="eur"||x.total!==120000||![1,2,3,4].includes(x.count)||!Array.isArray(x.payments))return "review";
 const amount=120000/x.count,seen=new Set(),paid=new Set();
 for(const p of x.payments){if(!p||typeof p.id!=="string"||!p.id||seen.has(p.id)||!Number.isInteger(p.index)||p.index<0||p.index>=x.count||p.amount!==amount||p.refund!=="none"||!["paid","pending","failed"].includes(p.status))return "review";seen.add(p.id);if(p.status==="paid"){if(paid.has(p.index))return "review";paid.add(p.index);}}
 if(!paid.has(0))return "await_first_payment";
 if(x.contract!==true||x.capacity!==true||x.adult!==true)return "await_manual_checks";
 if(x.payments.some(p=>p.status==="failed"&&!paid.has(p.index)))return "review_failed_installment";
 return paid.size===x.count?"manual_review_fully_paid":"manual_review_installments";
}
const p={id:"p0",index:0,amount:30000,refund:"none",status:"paid"},b={mode:"sandbox",verified:true,ownerMatches:true,currency:"eur",total:120000,count:4,contract:true,capacity:true,adult:true,payments:[p]};
const cases=[[b,"manual_review_installments"],[null,"review"],[{...b,payments:[]},"await_first_payment"],...Object.entries({mode:"live",verified:false,ownerMatches:false,currency:"usd",total:30000,count:5}).map(([k,v])=>[{...b,[k]:v},"review"]),...["contract","capacity","adult"].map(k=>[{...b,[k]:false},"await_manual_checks"]),... [{refund:"partial"},{amount:1}].map(v=>[{...b,payments:[{...p,...v}]},"review"]),[{...b,payments:[p,p]},"review"],[{...b,payments:[p,{...p,id:"p1"}]},"review"],[{...b,payments:[p,{...p,id:"p1",index:1,status:"failed"}]},"review_failed_installment"],[{...b,payments:[{...p,index:1}]},"await_first_payment"]];
for(const count of [1,2,3,4])cases.push([{...b,count,payments:Array.from({length:count},(_,index)=>({...p,id:"p"+index,index,amount:120000/count}))},"manual_review_fully_paid"]);
for(const [i,[input,expected]] of cases.entries())if(assess(input)!==expected)throw Error(String(i));
