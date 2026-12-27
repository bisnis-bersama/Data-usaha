
import {auth,onAuthStateChanged,signInWithEmailAndPassword} from './firebase.js';
const $=id=>document.getElementById(id);
onAuthStateChanged(auth,user=>{if(user)location.href='index.html'});
$('loginForm').addEventListener('submit',async e=>{e.preventDefault();$('loginBtn').disabled=true;$('message').textContent='Memeriksa akun…';try{await signInWithEmailAndPassword(auth,$('email').value.trim(),$('password').value)}catch(err){$('message').textContent='Login gagal: '+err.message}finally{$('loginBtn').disabled=false}});
