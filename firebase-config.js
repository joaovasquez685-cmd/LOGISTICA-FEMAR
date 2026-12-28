// 1) Pega aquí los datos de tu proyecto de Firebase (ver LEEME.md, paso 5)
const firebaseConfig = {
  apiKey: "AIzaSyBPSC8YLgUdkflUa4NIAZT_SF3sYfcjODU",
  authDomain: "seguridad-femar.firebaseapp.com",
  projectId: "seguridad-femar",
  appId: "1:425950317557:web:7542af6f5bb17c06a76ebc"
};
// No cambies lo de abajo
const DOMINIO = "@femar.app";
const ADMIN_EMAIL = "admin" + DOMINIO;
const DIAS = ["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function h12(v){if(!v)return"--";let[h,m]=v.split(":").map(Number);const s=h>=12?"p. m.":"a. m.";h=h%12||12;return h+":"+String(m).padStart(2,"0")+" "+s}
