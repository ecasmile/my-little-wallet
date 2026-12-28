/* Savings Section 5 — unified expandable savings workspace. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const money=n=>typeof window.money==='function'?window.money(Number(n)||0):'₱'+(Number(n)||0).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
function db(){return window.db||window.walletFamilyBridge?.db||null;}
function goalProgress(){const d=db();if(!d)return{saved:0,target:0,pct:0,count:0};const goals=Array.isArray(d.goals)?d.goals:[];let saved=0,target=0;goals.forEach(g=>{const t=Math.max(0,Number(g.target)||0);const a=(d.savings||[]).filter(x=>x.goal===g.name).reduce((n,x)=>n+((x.type==='Deposit'||x.type==='Transfer in')?Number(x.amount)||0:-(Number(x.amount)||0)),0);target+=t;saved+=Math.max(0,a);});return{saved,target,pct:target?Math.max(0,Math.min(100,saved/target*100)):0,count:goals.length};}
function flower(){const p=goalProgress(),stage=p.pct>=100?'🌸':p.pct>=65?'🌷':p.pct>=30?'🌼':p.pct>0?'🌱':'🌱';return '<div class="s5-flower-progress"><div class="s5-flower" style="--bloom:'+(0.55+p.pct/220).toFixed(2)+'">'+stage+'</div><div><b>Overall Savings Goal</b><strong>'+money(p.saved)+' / '+money(p.target)+'</strong><small>'+p.pct.toFixed(0)+'% grown · '+p.count+' goal'+(p.count===1?'':'s')+'</small><div class="s5-flower-track"><span style="width:'+p.pct+'%"></span></div></div></div>';}
function details(title,cls,open){const d=document.createElement('details');d.className='s5-fold '+(cls||'');d.open=!!open;const s=document.createElement('summary');s.textContent=title;d.appendChild(s);const body=document.createElement('div');body.className='s5-fold-body';d.appendChild(body);return{node:d,body};}
function build(){
 const savings=$('savings'),main=$('savingsMainPanel'),repay=$('savingsRepayPanel'),goals=$('goals');if(!savings||!main||!repay||!goals||main.dataset.section5==='yes')return false;
 const cards=[...main.children].filter(x=>x.classList.contains('card'));
 if(cards.length<6)return false;
 const entry=cards[0],snapshot=cards.find(x=>x.querySelector('#savingsSnapshotTotal')),activity=cards.find(x=>x.querySelector('#savingsCenterSummary')),accounts=cards.find(x=>x.querySelector('#sAccounts')),envelopes=cards.find(x=>x.querySelector('#sinkingFundList')),history=cards.find(x=>x.querySelector('#sList')),emergency=cards.find(x=>x.id==='emergencyFundCard');
 if(!entry||!snapshot||!activity||!accounts||!envelopes||!history)return false;
 const contrib=details('🌷 Contributions','s5-contributions',false),withdraw=details('🫧 Withdrawals','s5-withdrawals',false),myAccounts=details('💗 My Savings Accounts','s5-accounts',true),summary=details('📊 Savings Activity Summary','s5-summary',false),goalsFold=details('🌱 Savings Goals','s5-goals',false),garden=details('🌸 Penny Garden','s5-garden',false);
 const title=entry.querySelector('h2');if(title)title.textContent='Record a savings contribution';
 const type=$('sType');if(type){type.innerHTML='<option>Deposit</option>';type.value='Deposit';}
 contrib.body.appendChild(entry);
 const wf=document.createElement('div');wf.className='s5-withdraw-form';
 wf.innerHTML='<p class="muted">Record money taken out of a savings account. A withdrawal also appears in Savings Used &amp; Repayments so you can track how much you want to replenish.</p><label>Institution / account name<input id="s5WithdrawAccount" placeholder="Exact savings account name"></label><div class="row"><div><label>Date<input id="s5WithdrawDate" type="date"></label></div><div><label>Amount (₱)<input id="s5WithdrawAmount" type="number" min=".01" step=".01"></label></div></div><label>Goal (optional)<input id="s5WithdrawGoal" placeholder="Savings goal name"></label><label>Reason / where spent<input id="s5WithdrawNote" placeholder="What was the money used for?"></label><button type="button" class="primary" id="s5WithdrawSave">Save withdrawal</button>';
 withdraw.body.appendChild(wf);
 myAccounts.body.appendChild(snapshot);myAccounts.body.appendChild(accounts);if(emergency)myAccounts.body.appendChild(emergency);
 summary.body.appendChild(activity);summary.body.appendChild(history);
 goalsFold.body.appendChild(envelopes);
 const goalForm=goals.querySelector('.race-create-card'),goalList=$('gList'),gardenIntro=goals.querySelector('.panda-race-intro'),collection=goals.querySelector('#dreamlandCollection')?.closest('.card');
 if(goalForm)goalsFold.body.appendChild(goalForm);if(goalList)goalsFold.body.appendChild(goalList);
 if(gardenIntro)garden.body.appendChild(gardenIntro);if(collection)garden.body.appendChild(collection);
 goals.classList.add('hidden');goals.style.setProperty('display','none','important');
 const flowerHost=document.createElement('div');flowerHost.id='s5FlowerOverall';garden.body.insertBefore(flowerHost,garden.body.firstChild);
 main.replaceChildren(myAccounts.node,contrib.node,withdraw.node,goalsFold.node,garden.node,summary.node);
 main.dataset.section5='yes';
 $('s5WithdrawSave').addEventListener('click',saveWithdrawal);
 const date=$('s5WithdrawDate');if(date)date.value=window.walletFamilyBridge?.today||new Date().toLocaleDateString('en-CA');
 renderFlower();
 const style=document.createElement('style');style.textContent='#moneyhub #hubSavingsPanel .s5-fold,#savings .s5-fold{border:1px solid #f0ddeb;border-radius:20px;background:linear-gradient(145deg,#fff,#fff7fc 55%,#f6f1ff);box-shadow:inset 0 1px 5px #fff,0 5px 15px #a97d9b12;margin:11px 0;overflow:hidden}.s5-fold>summary{padding:15px 16px;cursor:pointer;list-style:none;color:#92658d;font-weight:800;font-size:14px}.s5-fold>summary::-webkit-details-marker{display:none}.s5-fold>summary:after{content:"＋";float:right;color:#bd88ae}.s5-fold[open]>summary:after{content:"－"}.s5-fold-body{padding:0 12px 13px}.s5-fold-body>.card{margin:8px 0;box-shadow:none;border:1px solid #f2e7f1;border-radius:15px}.s5-fold-body>.card h3{font-size:14px}.s5-withdraw-form{display:grid;gap:10px}.s5-withdraw-form label{display:grid;gap:5px;font-size:12px;color:#846c85;font-weight:700}.s5-withdraw-form input{box-sizing:border-box;width:100%;padding:11px;border:1px solid #eaddea;border-radius:12px;background:#fff}.s5-flower-progress{display:flex;align-items:center;gap:13px;padding:14px;border-radius:18px;background:linear-gradient(125deg,#fff0f7,#f1eaff,#eaf9f5);margin:0 0 13px;color:#806283}.s5-flower{font-size:48px;line-height:1;transform:scale(var(--bloom));transform-origin:center;filter:drop-shadow(0 5px 5px #b889a933);transition:transform .35s}.s5-flower-progress>div:last-child{flex:1;min-width:0}.s5-flower-progress b,.s5-flower-progress strong,.s5-flower-progress small{display:block}.s5-flower-progress strong{font-size:14px;margin:3px 0}.s5-flower-progress small{font-size:10px;color:#9a829b}.s5-flower-track{height:7px;background:#ffffffb8;border-radius:99px;overflow:hidden;margin-top:8px}.s5-flower-track span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#d99abc,#a994d7,#8dcab2)}#savingsMainPanel[data-section5=yes]>.s5-fold{width:100%;box-sizing:border-box}';
style.textContent += `
#savingsMainPanel[data-section5=yes]>.s5-fold{
 position:relative;border:1px solid rgba(255,255,255,.98);
 background:radial-gradient(ellipse at 18% 0%,rgba(255,255,255,.98),transparent 48%),linear-gradient(145deg,rgba(255,255,255,.94),rgba(255,231,244,.84) 54%,rgba(231,225,255,.9));
 box-shadow:inset 0 3px 8px rgba(255,255,255,.98),inset 0 -4px 8px rgba(161,119,181,.08),0 7px 17px rgba(154,104,159,.12);
 -webkit-backdrop-filter:blur(12px) saturate(1.4);backdrop-filter:blur(12px) saturate(1.4);
 transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease;
}
#savingsMainPanel[data-section5=yes]>.s5-fold>summary{
 position:relative;min-height:24px;padding:16px 17px;color:#87577f;
 text-shadow:0 1px 0 rgba(255,255,255,.9);font-weight:850;
}
#savingsMainPanel[data-section5=yes]>.s5-fold>summary:before{
 content:"";position:absolute;left:12px;right:12px;top:4px;height:35%;
 border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.66),transparent);pointer-events:none;
}
#savingsMainPanel[data-section5=yes]>.s5-fold[open]{
 border-color:rgba(224,183,218,.9);
 box-shadow:inset 0 3px 8px #ffffff,0 9px 20px rgba(154,104,159,.16),0 0 18px rgba(238,174,214,.18);
}
#savingsMainPanel[data-section5=yes]>.s5-fold>summary:active{transform:scale(.99)}
#savingsMainPanel[data-section5=yes]>.s5-fold .s5-fold-body{padding:2px 13px 14px}
#savingsMainPanel[data-section5=yes] .s5-flower-progress{
 border:1px solid rgba(255,255,255,.92);
 background:radial-gradient(ellipse at 20% 0%,#fff,transparent 52%),linear-gradient(125deg,rgba(255,232,245,.94),rgba(237,230,255,.94) 58%,rgba(225,247,239,.92));
 box-shadow:inset 0 2px 6px #ffffff,0 6px 14px rgba(157,111,164,.1);
}
#savingsMainPanel[data-section5=yes] .s5-flower{filter:drop-shadow(0 5px 7px rgba(167,111,158,.24))}
@media(prefers-reduced-motion:reduce){#savingsMainPanel[data-section5=yes]>.s5-fold{transition:none}}
`;
document.head.appendChild(style);
 return true;
}
function renderFlower(){const host=$('s5FlowerOverall');if(host)host.innerHTML=flower();}
function saveWithdrawal(){
 const d=db();if(!d||!Array.isArray(d.savings)||!Array.isArray(d.repay))return alert('Savings records are not ready yet.');
 const account=$('s5WithdrawAccount').value.trim(),date=$('s5WithdrawDate').value,amount=Number($('s5WithdrawAmount').value),goal=$('s5WithdrawGoal').value.trim(),note=$('s5WithdrawNote').value.trim();
 if(!account||!date||!Number.isFinite(amount)||amount<=0||!note)return alert('Enter the account, date, amount, and reason.');
 const balances=typeof window.hubSavingsBalances==='function'?window.hubSavingsBalances():{};
 if(amount>(Number(balances[account])||0)+.00001)return alert('This withdrawal is greater than the available balance in '+account+'.');
 if(!confirm('Record a withdrawal of '+money(amount)+' from '+account+'? It will also be added to Savings Used & Repayments.'))return;
 const entry={id:'saving-'+Date.now()+'-'+Math.floor(Math.random()*10000),account,type:'Withdrawal',date,amount,goal,note};
 const linked={id:'saving-debt-'+entry.id,savingsId:entry.id,account,ref:'Savings used · '+account+' · '+note,type:'Amount used',date,amount,source:'savings-withdrawal'};
 d.savings.unshift(entry);d.repay.unshift(linked);
 const bridge=window.walletFamilyBridge;if(!bridge||typeof bridge.save!=='function'){d.savings.shift();d.repay.shift();return alert('Wallet saving is not ready. Your withdrawal was not saved. Please try again.');}if(!bridge.save()){d.savings.shift();d.repay.shift();return;}
 ['s5WithdrawAmount','s5WithdrawGoal','s5WithdrawNote'].forEach(id=>$(id).value='');renderFlower();
}
function wrapSavingsShow(){if(typeof window.savingsShow!=='function'||window.savingsShow.__s5)return;const old=window.savingsShow;window.savingsShow=function(which){if(which==='garden'){const a=$('savingsMainPanel'),r=$('savingsRepayPanel');if(a)a.classList.remove('hidden');if(r)r.classList.add('hidden');const fold=document.querySelector('#savingsMainPanel .s5-garden');if(fold){fold.open=true;fold.scrollIntoView({behavior:'smooth',block:'start'});}return;}old(which);};window.savingsShow.__s5=true;}
function wrapWalletGo(){if(typeof window.walletGo!=='function'||window.walletGo.__s5)return;const old=window.walletGo;window.walletGo=function(tab,subtab){if(tab==='goals'){old('moneyhub','savings');window.savingsShow('garden');return;}return old(tab,subtab);};window.walletGo.__s5=true;}
function init(){if(!build())return;wrapSavingsShow();wrapWalletGo();const oldSave=window.save;if(typeof oldSave==='function'&&!oldSave.__s5){window.save=function(){const result=oldSave.apply(this,arguments);if(result)renderFlower();return result;};window.save.__s5=true;}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.savingsSection5Refresh=renderFlower;
})();