'use strict';
const menu=document.querySelector('#menu'),nav=document.querySelector('#navlinks');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.matches('a,button'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});matchMedia('(min-width:851px)').addEventListener('change',closeMenu);
const modal=document.querySelector('#modal');let lastFocus;function show(title,body){lastFocus=document.activeElement;document.querySelector('#modalTitle').textContent=title;document.querySelector('#modalBody').textContent=body;modal.showModal()};modal.addEventListener('close',()=>lastFocus?.focus());document.querySelectorAll('[data-pending]').forEach(b=>b.addEventListener('click',()=>show('Productos del LIVE','P02 todavía no está integrado en esta versión de revisión. Kit Espiral Cinético: S/ 40, precio piloto informado. Disponibilidad, WhatsApp comercial y pago pendientes de confirmación. No se puede efectuar una compra.')));document.querySelectorAll('[data-place]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.place,b.dataset.story+' Texto editorial preliminar; relato completo pendiente de validación.')));
const track = document.querySelector('#track');
const cards = Array.from(track.children);
const titles = cards.map(card => card.querySelector('h3').textContent);
const dots = document.querySelector('#dots');
const gallery = document.querySelector('#galeria');
const carouselStatus = document.querySelector('#carouselStatus');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let index = 0;

const controls = titles.map((title, position) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', `Ver ${title}, obra ${position + 1} de ${cards.length}`);
  button.addEventListener('click', () => select(position));
  dots.append(button);
  return button;
});

function select(position) {
  const nextIndex = (position + cards.length) % cards.length;
  const changed = nextIndex !== index;
  index = nextIndex;

  cards.forEach((card, i) => {
    card.dataset.active = String(i === index);
    controls[i].setAttribute('aria-current', String(i === index));
  });
  if (changed) {
    track.append(...cards.slice(index), ...cards.slice(0, index));
  }

  carouselStatus.textContent = `Obra ${index + 1} de ${cards.length}: ${titles[index]}`;
  if (changed && !reducedMotion.matches && track.animate) {
    track.animate([{ opacity: .72 }, { opacity: 1 }], {
      duration: 180,
      easing: 'ease-out'
    });
  }
}

document.querySelector('#prev').addEventListener('click', () => select(index - 1));
document.querySelector('#next').addEventListener('click', () => select(index + 1));
gallery.addEventListener('keydown', event => {
  const positions = {
    ArrowLeft: index - 1,
    ArrowRight: index + 1,
    Home: 0,
    End: cards.length - 1
  };

  if (event.altKey || event.ctrlKey || event.metaKey || !Object.hasOwn(positions, event.key)) return;

  event.preventDefault();
  select(positions[event.key]);
  if (dots.contains(event.target)) controls[index].focus();
});

let swipeStart = null;
track.addEventListener('touchstart', event => {
  swipeStart = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });

track.addEventListener('touchend', event => {
  const start = swipeStart;
  swipeStart = null;
  if (!start) return;

  const end = Array.from(event.changedTouches).find(touch => touch.identifier === start.identifier);
  if (!end) return;

  const dx = end.clientX - start.clientX;
  const dy = end.clientY - start.clientY;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
    select(index + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

track.addEventListener('touchcancel', () => {
  swipeStart = null;
}, { passive: true });

select(0);

document.querySelector("[data-pendulos]").addEventListener("click",()=>show("Péndulos y Mandalas","Kit Espiral Cinético — S/ 40 (precio piloto informado). Espiral, esfera, base LED pequeña de madera y lámpara. Disponibilidad por confirmar; compra no habilitada."));
