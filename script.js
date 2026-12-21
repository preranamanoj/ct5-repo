'use strict';
// Scotia WealthLab: educational, fictional prototype. No brokerage connection.
const $ = id => document.getElementById(id);
const money = n => new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD',maximumFractionDigits:0}).format(n);
const clamp = (v,min,max) => Math.min(max,Math.max(min,Number.isFinite(v)?v:min));
function futureValue(initial, monthly, years, annualRate){
  const months = Math.round(years*12), r=annualRate/12;
  return initial*Math.pow(1+r,months)+(r===0?monthly*months:monthly*(Math.pow(1+r,months)-1)/r);
}
function drawChart(initial,monthly,years){
  const canvas=$('growthChart');if(!canvas)return;
  const {width,height}=canvas.getBoundingClientRect();if(!width)return;
  const dpr=window.devicePixelRatio||1;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  const c=canvas.getContext('2d');c.scale(dpr,dpr);c.clearRect(0,0,width,height);
  const max=Math.max(futureValue(initial,monthly,years,.05),initial+monthly*years*12,1)*1.1;
  c.strokeStyle='#e5e8ef';c.lineWidth=1;
  for(let i=0;i<4;i++){let y=12+i*(height-25)/3;c.beginPath();c.moveTo(8,y);c.lineTo(width-8,y);c.stroke();}
  function line(value,color,fill){c.beginPath();for(let i=0;i<=75;i++){const t=years*i/75,x=10+(width-20)*i/75,y=height-12-(height-28)*value(t)/max;i?c.lineTo(x,y):c.moveTo(x,y);}if(fill){c.lineTo(width-10,height-12);c.lineTo(10,height-12);c.closePath();c.fillStyle='rgba(220,23,56,.09)';c.fill();c.beginPath();for(let i=0;i<=75;i++){let t=years*i/75,x=10+(width-20)*i/75,y=height-12-(height-28)*value(t)/max;i?c.lineTo(x,y):c.moveTo(x,y);}}c.strokeStyle=color;c.lineWidth=2.8;c.stroke();}
  line(t=>futureValue(initial,monthly,t,.05),'#dc1738',true);
  line(t=>initial+monthly*12*t,'#8b97a8',false);
}
function updateSimulator(){
  if(!$('initial'))return;
  const initial=+$('initial').value,monthly=+$('monthly').value,years=+$('years').value;
  $('initialText').textContent=money(initial);$('monthlyText').textContent=money(monthly);$('yearsText').textContent=years+' years';
  const contributed=initial+monthly*12*years, mid=futureValue(initial,monthly,years,.05);
  $('futureValue').textContent=money(mid);$('contrib').textContent=money(contributed);$('growth').textContent=money(mid-contributed);
  $('low').textContent=money(futureValue(initial,monthly,years,0));$('mid').textContent=money(mid);$('high').textContent=money(futureValue(initial,monthly,years,.08));
  drawChart(initial,monthly,years);
}
['initial','monthly','years'].forEach(id=>$(id)?.addEventListener('input',updateSimulator));
window.addEventListener('resize',updateSimulator);updateSimulator();
function updateBudget(){
  if(!$('income'))return;
  const keys=['income','rent','food','transport','bills','other','emergency','invest'];
  const v=Object.fromEntries(keys.map(k=>[k,clamp(+$((k)).value||0,0,1e7)]));
  const essentials=v.rent+v.food+v.transport+v.bills+v.other;
  const remaining=v.income-essentials-v.emergency-v.invest;
  $('expensesResult').textContent=money(essentials);$('leftResult').textContent=money(remaining);
  $('leftResult').style.color=remaining<0?'#b51431':'#0f8764';
  $('budgetAdvice').textContent=remaining<0?'Your plan exceeds your income. Consider reducing contributions or expenses before investing.':remaining<100?'Your budget is tight. Consider keeping a cash buffer before investing.':'Your plan has some breathing room. Investing still involves risk; consider emergency savings first.';
}
['income','rent','food','transport','bills','other','emergency','invest'].forEach(id=>$(id)?.addEventListener('input',updateBudget));updateBudget();
const answers=[
  [/etf|index fund/i,'An ETF is a fund that trades on an exchange. It may hold many stocks or bonds, helping diversify a portfolio, although it can still lose value.'],
  [/compound|growth|return/i,'Compound growth occurs when earnings themselves start earning returns. The simulator uses fixed hypothetical rates to teach this concept. Real markets fluctuate.'],
  [/risk|crash|lose|market/i,'Markets can decline sharply and may take years to recover. Diversification and a longer investment time horizon may help manage some risks, but losses remain possible.'],
  [/tfsa|rrsp|fhsa/i,'TFSA, RRSP, and FHSA are Canadian account types with different eligibility, tax rules, and contribution limits. Check the CRA for current rules; this prototype cannot determine your eligibility.'],
  [/budget|rent|afford|student/i,'Prioritize rent, tuition, food, expensive debt, and accessible emergency savings. Only consider investing amounts you can afford to leave exposed to market risk.'],
  [/stock|diversif|portfolio/i,'A portfolio is a collection of investments. Concentrating in one company increases company-specific risk. Diversification spreads exposure but does not eliminate market risk.'],
  [/start|begin|first/i,'First calculate monthly cash flow, learn account rules and fees, and define when you need the money. A diversified, low-fee approach is worth researching, but there is no universal best investment.']
];
function askCoach(question){const chat=$('chat');if(!chat||!question.trim())return;
  function bubble(text,cls){const div=document.createElement('div');div.className='bubble '+cls;div.textContent=text;chat.appendChild(div);}
  bubble(question,'user');const result=answers.find(([test])=>test.test(question));
  bubble(result?result[1]:'This is a demo, not a live AI service. Try asking about ETFs, compound interest, market risk, Canadian account types, budgeting, or getting started.','bot');
  chat.scrollTop=chat.scrollHeight;
}
$('chatForm')?.addEventListener('submit',e=>{e.preventDefault();const input=$('question');askCoach(input.value);input.value='';});
document.querySelectorAll('[data-question]').forEach(button=>button.addEventListener('click',()=>askCoach(button.dataset.question)));
