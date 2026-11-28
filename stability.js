'use strict';
(() => {
 const d=window.R7_STABILITY;if(!d)return;
 const $=id=>document.getElementById(id),years=[2023,2024,2025,2026];
 const labels={top_left:'左上',top:'上方',top_right:'右上',left:'左側',right:'右側',bottom_left:'左下',bottom:'下方',bottom_right:'右下'};
 const tier={direct:'直接估計',pooled:'部分匯聚',league_reference:'僅聯盟參考',insufficient:'資料不足'};
 const f=(v,d=2)=>v==null||!Number.isFinite(v)?'—':v.toLocaleString('zh-TW',{minimumFractionDigits:d,maximumFractionDigits:d});
 const sig=(v,d=2)=>v==null?'—':(v>0?'+':'')+f(v,d);
 const table=(id,heads,rows)=>{const target=$(id);if(!target)return;const t=document.createElement('table');const thead=t.createTHead(),tr=thead.insertRow();heads.forEach(x=>{const th=document.createElement('th');th.textContent=x;tr.appendChild(th)});const body=t.createTBody();rows.forEach(row=>{const tr=body.insertRow();row.forEach(v=>{tr.insertCell().textContent=v})});target.replaceChildren(t)};
 window.R7_render=u=>{if(!$('r7Annual'))return;table('r7Annual',['年度','球數','場次','估計等級','EUZ 淨面積差（平方原始單位）'],years.map(y=>{const r=d.annual_euz.find(r=>r.umpire===u&&r.year===y);return [y,r?f(r.n,0):'—',r?f(r.games,0):'—',r?tier[r.tier]||r.tier:'未出現',r?.reportable?sig(r.delta_area,0):'—']}));table('r7Regions',['區域',...years],Object.entries(labels).map(([k,v])=>[v,...years.map(y=>{const r=d.annual_regions.find(r=>r.umpire===u&&r.year===y&&r.region===k);return r?.reportable?sig(r.delta_pp):'—'})]));$('r7Note').textContent=`${u}｜此表為歷史年度點估計，不推論未來判決，也不把方向變動視為裁判能力變動。`};
 table('r7Summary',['年度','指標','可比較組合','方向一致（排除零）','Spearman','絕對變化中位數'],d.summary.filter(r=>r.kind!=='half_region').map(r=>[r.period,r.kind==='EUZ'?'EUZ 面積':'八區機率',r.n,`${r.same}/${r.nonzero}（${f(r.agreement*100,1)}%）`,f(r.rho,3),f(r.median_change,r.kind==='EUZ'?1:2)]));
 table('r7Half',['年度','雙組均可報告','方向一致（組數）','相關係數'],d.summary.filter(r=>r.kind==='half_region').map(r=>[r.period,r.n,`${r.same}/${r.nonzero}`,f(r.rho,3)]));
 const names={hand_count:'投打＋球數（不分區，初步門檻）',all_region:'八區（不細分）',hand_pair:'八區＋投打組合',count_label:'八區＋球數',hand_count_region:'八區＋投打＋球數'};
 table('r7Support',['細分方式','觀察組合','達門檻組合','比例'],d.support.map(r=>[names[r.kind],f(r.n,0),f(r.reportable,0),f(100*r.reportable/r.n,2)+'%']));
})();
