/* Savings Section 5 — unified expandable savings workspace. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const money=n=>typeof window.money==='function'?window.money(Number(n)||0):'₱'+(Number(n)||0).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
function db(){return window.db||window.walletFamilyBridge?.db||null;}
function goalProgress(){const d=db();if(!d)return{saved:0,target:0,pct:0,count:0};const goals=Array.isArray(d.goals)?d.goals:[];let saved=0,target=0;goals.forEach(g=>{const t=Math.max(0,Number(g.target)||0);const a=(d.savings||[]).filter(x=>x.goal===g.name).reduce((n,x)=>n+((x.type==='Deposit'||x.type==='Transfer in')?Number(x.amount)||0:-(Number(x.amount)||0)),0);target+=t;saved+=Math.max(0,a);});return{saved,target,pct:target?Math.max(0,Math.min(100,saved/target*100)):0,count:goals.length};}
function flower(){const p=goalProgress(),level=p.pct>=100?'Fully bloomed':p.pct>=65?'Blooming':p.pct>=30?'Growing':'Just planted';const petals=Array.from({length:8},(_,i)=>'<i class="s5-petal" style="--petal:'+i+'"></i>').join('');return '<div class="s5-flower-progress"><div class="s5-flower-scene" role="img" aria-label="Savings goal flower: '+p.pct.toFixed(0)+' percent grown"><div class="s5-flower-stem"></div><div class="s5-flower-leaf s5-leaf-left"></div><div class="s5-flower-leaf s5-leaf-right"></div><div class="s5-flower-bloom" style="--bloom:'+Math.max(.22,Math.min(1,.22+p.pct/128)).toFixed(2)+'">'+petals+'<i class="s5-flower-center"></i></div><div class="s5-flower-ground"></div></div><div class="s5-flower-copy"><b>Overall Savings Goal</b><strong>'+money(p.saved)+' / '+money(p.target)+'</strong><small>'+p.pct.toFixed(0)+'% grown · '+level+' · '+p.count+' goal'+(p.count===1?'':'s')+'</small><div class="s5-flower-milestones"><span class="'+(p.pct>=30?'reached':'')+'">Plant</span><span class="'+(p.pct>=65?'reached':'')+'">Bloom</span><span class="'+(p.pct>=100?'reached':'')+'">Full bloom</span></div></div></div>';}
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
 const flowerStyle=document.createElement('style');flowerStyle.textContent=`
#savingsMainPanel[data-section5=yes] .s5-flower-progress{min-height:132px;gap:15px;overflow:hidden}
#savingsMainPanel[data-section5=yes] .s5-flower-scene{position:relative;flex:0 0 104px;height:118px;display:flex;align-items:flex-end;justify-content:center}
#savingsMainPanel[data-section5=yes] .s5-flower-ground{position:absolute;bottom:5px;width:76px;height:13px;border-radius:50%;background:radial-gradient(ellipse,rgba(135,112,151,.2),transparent 72%)}
#savingsMainPanel[data-section5=yes] .s5-flower-stem{position:absolute;bottom:12px;width:7px;height:55px;border-radius:9px;background:linear-gradient(90deg,#77b99b,#b4dfbd 48%,#6da98d);box-shadow:inset 1px 0 2px #ffffffa8;transform:rotate(-3deg);transform-origin:bottom;z-index:1}
#savingsMainPanel[data-section5=yes] .s5-flower-leaf{position:absolute;bottom:34px;width:27px;height:14px;background:linear-gradient(145deg,#d5f2ce,#70b992);border:1px solid rgba(255,255,255,.75);border-radius:100% 0 100% 0;z-index:2;box-shadow:inset 1px 1px 3px #ffffffa8,0 2px 4px #6c9b7a2a}
#savingsMainPanel[data-section5=yes] .s5-leaf-left{left:21px;transform:rotate(18deg)}
#savingsMainPanel[data-section5=yes] .s5-leaf-right{right:19px;bottom:49px;transform:rotate(78deg) scale(.82)}
#savingsMainPanel[data-section5=yes] .s5-flower-bloom{position:absolute;left:50%;bottom:63px;width:70px;height:70px;transform:translateX(-50%) scale(var(--bloom));transform-origin:50% 75%;z-index:3;transition:transform .45s cubic-bezier(.2,.8,.2,1)}
#savingsMainPanel[data-section5=yes] .s5-petal{position:absolute;left:50%;top:50%;width:25px;height:38px;margin:-19px 0 0 -12.5px;border-radius:55% 55% 48% 48%;transform:rotate(calc(var(--petal)*45deg)) translateY(-16px);transform-origin:50% 50%;background:radial-gradient(ellipse at 35% 22%,#fff 0%,#ffeaf5 22%,#e9a9d1 64%,#c985bd 100%);border:1px solid rgba(255,255,255,.82);box-shadow:inset 2px 3px 5px rgba(255,255,255,.78),inset -2px -3px 5px rgba(151,83,145,.18),0 3px 6px rgba(150,93,145,.16)}
#savingsMainPanel[data-section5=yes] .s5-flower-center{position:absolute;left:50%;top:50%;width:22px;height:22px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 32% 25%,#fff9d9,#f7d98b 48%,#d8a85c 100%);border:1px solid #fff4d5;box-shadow:inset 0 2px 3px #fff,0 2px 5px #a87d4c55}
#savingsMainPanel[data-section5=yes] .s5-flower-copy{flex:1;min-width:0}
#savingsMainPanel[data-section5=yes] .s5-flower-milestones{display:flex;gap:5px;margin-top:9px}
#savingsMainPanel[data-section5=yes] .s5-flower-milestones span{flex:1;text-align:center;padding:4px 3px;border-radius:99px;font-size:9px;font-weight:700;color:#a58da5;background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.8)}
#savingsMainPanel[data-section5=yes] .s5-flower-milestones span.reached{color:#805a88;background:linear-gradient(120deg,#f9dced,#e8e0fb);box-shadow:inset 0 1px 3px #fff}
@media(max-width:380px){#savingsMainPanel[data-section5=yes] .s5-flower-scene{flex-basis:88px;transform:scale(.9);transform-origin:center left;margin-right:-7px}#savingsMainPanel[data-section5=yes] .s5-flower-progress{gap:8px;padding:10px}}
@media(prefers-reduced-motion:reduce){#savingsMainPanel[data-section5=yes] .s5-flower-bloom{transition:none}}
`;document.head.appendChild(flowerStyle);
 const debtStyle=document.createElement('style');debtStyle.textContent=`
#s5DebtFlower{margin:0 0 12px}
#s5DebtFlower .s5-debt-blossom{display:flex;align-items:center;gap:12px;min-height:142px;padding:10px 13px;border:1px solid rgba(255,255,255,.96);border-radius:22px;overflow:hidden;color:#805f83;background:radial-gradient(ellipse at 24% 0%,#fff,transparent 52%),linear-gradient(130deg,rgba(255,229,244,.96),rgba(235,228,255,.96) 58%,rgba(222,247,238,.92));box-shadow:inset 0 3px 8px #ffffff,0 8px 18px rgba(157,111,164,.13)}
#s5DebtFlower .s5-debt-scene{position:relative;flex:0 0 112px;height:126px}
#s5DebtFlower .s5-debt-stem{position:absolute;left:54px;bottom:8px;width:7px;height:56px;border-radius:9px;background:linear-gradient(90deg,#72ad91,#c2e7c2,#6ca88a);box-shadow:inset 1px 0 2px #fff}
#s5DebtFlower .s5-debt-leaf{position:absolute;bottom:31px;width:30px;height:15px;border-radius:100% 0 100% 0;background:linear-gradient(145deg,#e0f7d5,#80bd9d);border:1px solid #ffffffc9;box-shadow:inset 1px 1px 4px #fff,0 3px 5px #759b7a35}
#s5DebtFlower .leaf-one{left:25px;transform:rotate(15deg)}#s5DebtFlower .leaf-two{right:17px;bottom:48px;transform:rotate(80deg) scale(.8)}
#s5DebtFlower .s5-debt-bloom{position:absolute;left:55px;top:7px;width:72px;height:72px;transform:translateX(-50%) scale(var(--bloom));transform-origin:50% 70%;transition:transform .5s cubic-bezier(.2,.8,.2,1);z-index:2}
#s5DebtFlower .s5-debt-petal{position:absolute;left:50%;top:50%;width:24px;height:39px;margin:-19px 0 0 -12px;border-radius:58% 58% 48% 48%;transform:rotate(calc(var(--petal)*36deg)) translateY(-15px);background:radial-gradient(ellipse at 32% 20%,#fff 0%,#fff0fa 22%,#d8c0fa 62%,#ad91d8 100%);border:1px solid #ffffffd9;box-shadow:inset 2px 3px 5px #ffffffc9,inset -2px -3px 5px #876ba52e,0 3px 7px #9275aa38}
#s5DebtFlower .s5-debt-heart{position:absolute;left:50%;top:50%;width:24px;height:24px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 30% 25%,#fff8fc,#f3b7d8 50%,#c57ba9);border:1px solid #fff;box-shadow:inset 0 2px 4px #fff,0 3px 6px #a76b9d55}
#s5DebtFlower .s5-debt-orbit{position:absolute;left:55px;top:43px;width:88px;height:42px;border:1px solid rgba(255,255,255,.7);border-radius:50%;transform:rotate(-28deg);z-index:1}
#s5DebtFlower .orbit-two{width:94px;height:54px;transform:rotate(38deg);border-color:rgba(190,157,221,.34)}
#s5DebtFlower .s5-debt-spark{position:absolute;color:#fff;font-style:normal;text-shadow:0 1px 5px #c28fce;animation:s5DebtFloat 3.2s ease-in-out infinite}
#s5DebtFlower .spark-one{left:9px;top:22px}.spark-two{right:3px;top:43px;animation-delay:.8s}.spark-three{left:18px;bottom:20px;animation-delay:1.4s}
@keyframes s5DebtFloat{0%,100%{transform:translateY(0) scale(.9);opacity:.65}50%{transform:translateY(-6px) scale(1.12);opacity:1}}
#s5DebtFlower .s5-debt-copy{flex:1;min-width:0}
#s5DebtFlower .s5-debt-copy>b{display:block;font-size:12px;color:#855d88}
#s5DebtFlower .s5-debt-copy>strong{display:block;margin:5px 0 1px;font-size:18px;color:#80547f}
#s5DebtFlower .s5-debt-copy>strong small{font-size:10px;font-weight:700}
#s5DebtFlower .s5-debt-remaining{font-size:11px;font-weight:800;color:#9c7295}
#s5DebtFlower .s5-debt-caption{font-size:10px;color:#9b849e;margin-top:4px}
#s5DebtFlower .s5-debt-milestones{display:flex;gap:4px;margin-top:8px}
#s5DebtFlower .s5-debt-milestones span{flex:1;padding:4px 2px;text-align:center;border:1px solid #ffffffc9;border-radius:99px;background:#ffffff80;color:#aa96aa;font-size:9px;font-weight:800}
#s5DebtFlower .s5-debt-milestones .reached{background:linear-gradient(120deg,#f8dced,#e5ddfa);color:#805d88;box-shadow:inset 0 1px 3px #fff}
@media(max-width:380px){#s5DebtFlower .s5-debt-blossom{gap:5px;padding:8px}#s5DebtFlower .s5-debt-scene{flex-basis:94px;transform:scale(.9);transform-origin:center left;margin-right:-7px}}
@media(prefers-reduced-motion:reduce){#s5DebtFlower .s5-debt-spark{animation:none}#s5DebtFlower .s5-debt-bloom{transition:none}}
`;document.head.appendChild(debtStyle);
 return true;
}
function renderFlower(){const host=$('s5FlowerOverall');if(host)host.innerHTML=flower();}

function repaymentFlower(){
 const d=db(),rows=Array.isArray(d?.repay)?d.repay:[];
 const used=rows.filter(x=>x.type==='Amount used').reduce((n,x)=>n+(Number(x.amount)||0),0);
 const paid=rows.filter(x=>x.type==='Repayment').reduce((n,x)=>n+(Number(x.amount)||0),0);
 const pct=used?Math.max(0,Math.min(100,paid/used*100)):0;
 const remaining=Math.max(0,used-paid),stage=pct>=100?'Debt fully replenished':pct>=65?'Almost restored':pct>=30?'Growing stronger':'A fresh start';
 const petals=Array.from({length:10},(_,i)=>'<i class="s5-debt-petal" style="--petal:'+i+'"></i>').join('');
 return '<section class="s5-debt-blossom" aria-label="Savings used repayment progress"><div class="s5-debt-scene"><i class="s5-debt-orbit orbit-one"></i><i class="s5-debt-orbit orbit-two"></i><div class="s5-debt-stem"></div><div class="s5-debt-leaf leaf-one"></div><div class="s5-debt-leaf leaf-two"></div><div class="s5-debt-bloom" style="--bloom:'+Math.max(.42,Math.min(1,.42+pct/172)).toFixed(2)+'">'+petals+'<i class="s5-debt-heart"></i></div><i class="s5-debt-spark spark-one">✦</i><i class="s5-debt-spark spark-two">✧</i><i class="s5-debt-spark spark-three">✦</i></div><div class="s5-debt-copy"><b>Penny’s Replenishment Blossom</b><strong>'+money(paid)+' <small>repaid</small></strong><div class="s5-debt-remaining">'+money(remaining)+' still to replenish</div><div class="s5-debt-caption">'+pct.toFixed(0)+'% restored · '+stage+'</div><div class="s5-debt-milestones"><span class="'+(pct>=30?'reached':'')+'">Started</span><span class="'+(pct>=65?'reached':'')+'">Growing</span><span class="'+(pct>=100?'reached':'')+'">Restored</span></div></div></section>';
}
function renderRepaymentFlower(){
 const panel=$('savingsRepayPanel'),list=$('rList');
 if(!panel||!list)return;
 let host=$('s5DebtFlower');
 if(!host){host=document.createElement('div');host.id='s5DebtFlower';host.className='s5-debt-flower-host';panel.insertBefore(host,panel.firstChild);}
 host.innerHTML=repaymentFlower();
}
function observeRepaymentUpdates(){
 const list=$('rList');if(!list||list.dataset.s5Observed==='yes')return;
 list.dataset.s5Observed='yes';
 new MutationObserver(renderRepaymentFlower).observe(list,{childList:true,subtree:true,characterData:true});
 renderRepaymentFlower();
}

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
function init(){if(!build())return;wrapSavingsShow();wrapWalletGo();observeRepaymentUpdates();const oldSave=window.save;if(typeof oldSave==='function'&&!oldSave.__s5){window.save=function(){const result=oldSave.apply(this,arguments);if(result){renderFlower();renderRepaymentFlower();}return result;};window.save.__s5=true;}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.savingsSection5Refresh=renderFlower;
})();