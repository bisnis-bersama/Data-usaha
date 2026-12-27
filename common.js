
import {auth,db,onAuthStateChanged,signOut,doc,getDoc,collection,onSnapshot,query,orderBy} from './firebase.js';
export const $=id=>document.getElementById(id);
export const norm=s=>String(s||'').trim().replace(/\s+/g,' ').toLocaleLowerCase('id');
export const fmt=n=>new Intl.NumberFormat('id-ID').format(Number(n)||0);
export const rupiah=n=>'Rp'+fmt(n);
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const when=v=>v?.toDate?v.toDate().toLocaleString('id-ID'):v?new Date(v).toLocaleString('id-ID'):'—';
export let currentUser=null,currentRole=null,items={},logs=[],withdrawals=[];
let unsubscribers=[];
export function clearSubscriptions(){unsubscribers.forEach(fn=>fn());unsubscribers=[]}
export function startData(){
 clearSubscriptions();
 unsubscribers.push(onSnapshot(collection(db,'products'),snap=>{items={};snap.forEach(d=>items[d.id]={id:d.id,...d.data()});window.dispatchEvent(new Event('partsdata'))},err=>console.error(err)));
 unsubscribers.push(onSnapshot(query(collection(db,'activity'),orderBy('at','desc')),snap=>{logs=snap.docs.map(d=>({id:d.id,...d.data()}));window.dispatchEvent(new Event('partsdata'))},err=>console.error(err)));
 unsubscribers.push(onSnapshot(query(collection(db,'withdrawals'),orderBy('at','desc')),snap=>{withdrawals=snap.docs.map(d=>({id:d.id,...d.data()}));window.dispatchEvent(new Event('partsdata'))},err=>console.error(err)));
}
export function totals(){
 const arr=Object.values(items),sold=logs.filter(x=>x.type==='out').reduce((s,x)=>s+(Number(x.value)||0),0);
 const withdrawn=withdrawals.filter(x=>x.status==='approved').reduce((s,x)=>s+(Number(x.amount)||0),0);
 const pending=withdrawals.filter(x=>x.status==='pending').reduce((s,x)=>s+(Number(x.amount)||0),0);
 return {inn:arr.reduce((s,x)=>s+(x.totalIn||0),0),out:arr.reduce((s,x)=>s+(x.totalOut||0),0),stock:arr.reduce((s,x)=>s+(x.totalIn||0)-(x.totalOut||0),0),types:arr.length,sold,withdrawn,pending,available:sold-withdrawn-pending};
}
export function layout(){
 const badge=$('userBadge'); if(badge)badge.textContent=(currentRole==='admin'?'ADMIN':'OWNER')+' · '+(currentUser?.email||'');
 const logout=$('logoutBtn'); if(logout)logout.onclick=()=>signOut(auth);
 document.querySelectorAll('[data-admin-only]').forEach(el=>el.classList.toggle('hidden',currentRole!=='admin'));
 document.querySelectorAll('[data-owner-only]').forEach(el=>el.classList.toggle('hidden',currentRole!=='owner'));
 document.querySelectorAll('[data-active]').forEach(el=>el.classList.toggle('active',el.dataset.active===location.pathname.split('/').pop()));
}
export function guard(){
 onAuthStateChanged(auth,async user=>{
  if(!user){location.href='login.html';return}
  currentUser=user;
  try{
   const snap=await getDoc(doc(db,'users',user.uid));
   if(!snap.exists())throw new Error('Profil peran belum dibuat di users/'+user.uid);
   currentRole=snap.data().role;window.partsRole=currentRole;
   if(!['admin','owner'].includes(currentRole))throw new Error('Role akun tidak valid.');
   layout();startData();window.dispatchEvent(new Event('partsauth'));
  }catch(err){alert(err.message);await signOut(auth);location.href='login.html'}
 });
}
export function requireRole(role){if(currentRole!==role)alert('Halaman ini khusus '+role+'.')}
