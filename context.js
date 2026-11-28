'use strict';
(()=>{
 const data=window.R71;if(!data)return;
 const $=id=>document.getElementById(id),years=[2023,2024,2025,2026];
 const labels={top_left:'左上',top:'上方',top_right:'右上',left:'左側',right:'右側',bottom_left:'左下',bottom:'下方',bottom_right:'右下'};
 const tier={direct:'直接估計',pooled:'部分匯聚',league_reference:'僅聯盟參考',insufficient:'資料不足'};
 const f=(v,d=2)=>v==null||!Number.isFinite(v)?'—':v.toLocaleString('zh-TW',{minimumFractionDigits:d,maximumFractionDigits:d});
 const signed=(v,d=2)=>v==null?'—':(v>0?'+':'')+f(v,d);
 const table=(id,heads,rows)=>{const target=$(id);if(!target)return;const t=document.createElement('table');const tr=t.createTHead().insertRow();heads.forEach(x=>{const th=document.createElement('th');th.textContent=x;tr.appendChild(th)});const body=t.createTBody();rows.forEach(row=>{const tr=body.insertRow();row.forEach(v=>tr.insertCell().textContent=v)});target.replaceChildren(t)};
 const opts=[...['LL','LR','RL','RR'].map(x=>['hand',x,(x[0]==='L'?'左投':'右投')+(x[1]==='L'?'左打':'右打')]),...Array.from({length:12},(_,i)=>{const b=Math.floor(i/3),s=i%3;return ['count',`${b}-${s}`,`${b} 壞 ${s} 好`]})];
 let u=null;const sel=$('r71Context');if(sel)opts.forEach(([k,v,l])=>{const o=document.createElement('option');o.value=k+'|'+v;o.textContent=l;sel.appendChild(o)});
 function draw(){if(!sel||!u)return;const [k,c]=sel.value.split('|');const match=r=>r.umpire===u&&r.kind===k&&r.context===c;
 table('r71Euz',['年度','球數','場次','等級','EUZ 淨面積差'],years.map(y=>{const r=data.euz.find(r=>match(r)&&r.year===y);return [y,r?f(r.n,0):'—',r?f(r.games,0):'—',r?tier[r.tier]:'未出現',r?.reportable?signed(r.delta_area,0):'—']}));
 table('r71Region',['區域',...years],Object.entries(labels).map(([k,v])=>[v,...years.map(y=>{const r=data.regions.find(r=>match(r)&&r.region===k&&r.year===y);return r?.reportable?signed(r.delta_pp):'—'})]));
 const rows=data.fixed.filter(match);table('r71Fixed',['年度','區域','前一年差（％）','後一年差（％）','支持球數（前／後）'],rows.map(r=>[`${r.year_a}–${r.year_b}`,labels[r.region],signed(r.value_a),signed(r.value_b),`${r.common_a} / ${r.common_b}`]));if(!rows.length)$('r71Fixed').textContent='此主審在此情境下沒有符合跨年度共同支持門檻的八區配對。';$('r71Note').textContent=`${u}｜此區獨立選擇單一投打組合或球數，不與上方篩選疊加。未顯示的估計不等於零。`;
 }
 window.R71_render=name=>{u=name;draw()};if(sel)sel.addEventListener('change',draw);
 const methods={EUZ:'EUZ',region:'八區',fixed_region:'八區・固定母體'};
 function summary(){const m=$('r71Method');if(!m)return;const s=data.summary.filter(r=>r.method===m.value);table('r71Summary',['情境','年度','可比較配對','方向一致（排除零）','Spearman'],opts.flatMap(([k,c,l])=>s.filter(r=>r.kind===k&&r.context===c).map(r=>[l,`${r.year_a}–${r.year_b}`,r.n,r.nonzero?`${r.same}/${r.nonzero}（${f(r.agreement*100,1)}%）`:'—',f(r.rho,3)])))}
 if($('r71Method')){$('r71Method').addEventListener('change',summary);summary()}
})();
