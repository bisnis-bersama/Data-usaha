
import {guard,items,totals,fmt,esc,norm} from './common.js';guard();
function render(){const t=totals();[['a',t.inn],['b',t.out],['c',t.stock],['d',t.types]].forEach(([id,v])=>document.getElementById(id).textContent=fmt(v));document.getElementById('summaryRows').innerHTML=Object.values(items).sort((a,b)=>a.name.localeCompare(b.name,'id')).map(x=>`<tr><td>${esc(x.name)}</td><td class="num">${fmt(x.totalIn||0)}</td><td class="num">${fmt(x.totalOut||0)}</td><td class="num">${fmt((x.totalIn||0)-(x.totalOut||0))}</td></tr>`).join('')||'<tr><td colspan="4" class="empty">Belum ada data.</td></tr>'}
window.addEventListener('partsdata',render);window.addEventListener('partsauth',render);
