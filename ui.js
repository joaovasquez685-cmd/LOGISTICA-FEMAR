// Botón del ojito: muestra u oculta la contraseña
document.addEventListener("click",e=>{
  const b=e.target.closest(".eye");if(!b)return;
  const i=b.parentElement.querySelector("input"),ver=i.type==="password";
  i.type=ver?"text":"password";b.textContent=ver?"🙈":"👁️";
  b.setAttribute("aria-label",ver?"Ocultar contraseña":"Mostrar contraseña");
});
