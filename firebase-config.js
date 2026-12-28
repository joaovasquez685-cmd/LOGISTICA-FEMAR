// 1) Pega aquí los datos de tu proyecto de Firebase (ver LEEME.md, paso 5)
const firebaseConfig = {
  apiKey: "PEGA_AQUI",
  authDomain: "PEGA_AQUI",
  projectId: "PEGA_AQUI",
  appId: "PEGA_AQUI"
};
// No cambies lo de abajo
const DOMINIO = "@femar.app";
const ADMIN_EMAIL = "admin" + DOMINIO;
const DIAS = ["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function h12(v){if(!v)return"--";let[h,m]=v.split(":").map(Number);const s=h>=12?"p. m.":"a. m.";h=h%12||12;return h+":"+String(m).padStart(2,"0")+" "+s}
