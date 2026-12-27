
import {auth,db,onAuthStateChanged,signInWithEmailAndPassword,collection,doc,addDoc,updateDoc,runTransaction,serverTimestamp} from './firebase.js';
import {createUserWithEmailAndPassword,updateProfile} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
const $=id=>document.getElementById(id);
onAuthStateChanged(auth,user=>{if(user)location.href='index.html'});
$('registerForm').addEventListener('submit',async e=>{
 e.preventDefault();
 const name=$('name').value.trim(),email=$('email').value.trim(),password=$('password').value,confirm=$('confirmPassword').value;
 if(password!==confirm){$('message').textContent='Konfirmasi password tidak sama.';return}
 if(password.length<6){$('message').textContent='Password minimal 6 karakter.';return}
 $('registerBtn').disabled=true;$('message').textContent='Membuat akun…';
 try{
  const credential=await createUserWithEmailAndPassword(auth,email,password);
  await updateProfile(credential.user,{displayName:name});
  await runTransaction(db,async tx=>{
   tx.set(doc(db,'users',credential.user.uid),{name,email,role:'admin',createdAt:serverTimestamp()});
  });
  $('message').textContent='Pendaftaran berhasil. Akun dibuat dengan role admin.';
  location.href='index.html';
 }catch(err){
  $('message').textContent='Pendaftaran gagal: '+err.message;
  $('registerBtn').disabled=false;
 }
});
