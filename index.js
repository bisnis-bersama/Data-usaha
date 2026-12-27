
import {guard,totals,logs,fmt,rupiah,when} from './common.js';
guard();
function render(){const t=totals();for(const [id,v] of Object.entries({totalIn:fmt(t.inn),totalOut:fmt(t.out),totalStock:fmt(t.stock),types:fmt(t.types),soldValue:rupiah(t.sold),withdrawn:rupiah(t.withdrawn),pending:rupiah(t.pending),available:rupiah(t.available)})){const el=document.getElementById(id);if(el)el.textContent=v}
 const el=document.getElementById('recent');if(el)el.innerHTML=logs.slice(0,8).map(x=>`<div class="list-row"><span>${x.type==='in'?'Barang masuk':x.type==='out'?'Barang terjual':x.type==='price'?'Edit harga':'Aktivitas'} · ${x.name||''}<br><small>${when(x.at)}</small></span><b>${x.qty||''} ${x.qty?'pcs':''}</b></div>`).join('')||'Belum ada aktivitas.';
}
window.addEventListener('partsdata',render);window.addEventListener('partsauth',render);
