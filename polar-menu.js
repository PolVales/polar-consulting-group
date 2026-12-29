/* Polar — menú a pantalla completa (todas las páginas) */
(function(){
  var mb=document.getElementById('ev-menu-btn'),menu=document.getElementById('ev-menu'),mt=document.getElementById('ev-menu-txt'),root=document.documentElement;
  if(!mb||!menu)return;
  function setMenu(open){menu.hidden=!open;mb.setAttribute('aria-expanded',open?'true':'false');mt.textContent=open?mb.getAttribute('data-close'):mb.getAttribute('data-open');root.style.overflow=open?'hidden':'';root.classList.toggle('ev-menu',open)}
  mb.addEventListener('click',function(){setMenu(menu.hidden)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!menu.hidden){setMenu(false);mb.focus()}});
  menu.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
})();
