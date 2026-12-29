// Abre y cierra el menú en celular.
const botonMenu = document.querySelector('.boton-menu');
const menu = document.querySelector('.menu');

function cambiarMenu(abierto) {
  menu.classList.toggle('menu--abierto', abierto);
  // aria-expanded le avisa a los lectores de pantalla si el menú está abierto
  botonMenu.setAttribute('aria-expanded', abierto);
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
}

botonMenu.addEventListener('click', () => {
  cambiarMenu(!menu.classList.contains('menu--abierto'));
});

// Al tocar un enlace, el menú se cierra para dejar ver la sección
menu.addEventListener('click', (evento) => {
  if (evento.target.matches('a')) cambiarMenu(false);
});

// También se cierra con la tecla Escape
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape') cambiarMenu(false);
});
