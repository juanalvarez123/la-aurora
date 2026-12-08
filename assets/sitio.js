// Año actual en el pie
document.getElementById('anio').textContent = new Date().getFullYear();

// Menú hamburguesa: abre y cierra el panel en pantallas estrechas
const btnMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu-principal');
const pintarMenu = (abierto) => {
  menu.classList.toggle('abierto', abierto);
  btnMenu.setAttribute('aria-expanded', String(abierto));
  btnMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
};
btnMenu.addEventListener('click', () => pintarMenu(!menu.classList.contains('abierto')));
// Al tocar un enlace el panel estorba: se cierra y deja ver el salto
menu.addEventListener('click', (e) => { if (e.target.closest('a')) pintarMenu(false); });
// Escape cierra, y tocar fuera de la barra también
addEventListener('keydown', (e) => { if (e.key === 'Escape') pintarMenu(false); });
document.addEventListener('click', (e) => {
  if (!e.target.closest('#barra')) pintarMenu(false);
});

// Sombra de la barra al bajar
const barra = document.getElementById('barra');
const alScroll = () => barra.classList.toggle('pegada', window.scrollY > 8);
alScroll();
addEventListener('scroll', alScroll, {passive:true});

// Aparición progresiva de las secciones
const obs = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  });
}, {threshold:0.12, rootMargin:'0px 0px -40px'});
document.querySelectorAll('.revela').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 70 + 'ms';
  obs.observe(el);
});
