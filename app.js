'use strict';
const menu=document.querySelector('#menu'),nav=document.querySelector('#navlinks');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.matches('a,button'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});matchMedia('(min-width:851px)').addEventListener('change',closeMenu);
const modal=document.querySelector('#modal');let lastFocus;function show(title,body){lastFocus=document.activeElement;document.querySelector('#modalTitle').textContent=title;document.querySelector('#modalBody').textContent=body;modal.showModal()};modal.addEventListener('close',()=>lastFocus?.focus());document.querySelectorAll('[data-pending]').forEach(b=>b.addEventListener('click',()=>show('Productos del LIVE','P02 todavía no está integrado en esta versión de revisión. Kit Espiral Cinético: S/ 40, precio piloto informado. Disponibilidad, WhatsApp comercial y pago pendientes de confirmación. No se puede efectuar una compra.')));document.querySelectorAll('[data-place]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.place,b.dataset.story+' Texto editorial preliminar; relato completo pendiente de validación.')));
const track = document.querySelector('#track');
const cards = Array.from(track.children);
const dots = document.querySelector('#dots');
const gallery = document.querySelector('#galeria');
const carouselStatus = document.querySelector('#carouselStatus');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const previous = document.querySelector('#prev');
const next = document.querySelector('#next');
const filters = Array.from(document.querySelectorAll('[data-filter]'));
let visibleCards = cards;
let controls = [];
let index = 0;

function select(position) {
  index = (position + visibleCards.length) % visibleCards.length;
  const active = visibleCards[index];
  const focusedCard = document.activeElement.closest('#track figure');
  cards.forEach(card => { card.dataset.active = String(card === active); });
  controls.forEach((button, i) => button.setAttribute('aria-current', String(i === index)));

  if (visibleCards.length > 1) {
    track.append(...visibleCards.slice(index), ...visibleCards.slice(0, index));
  }
  if (focusedCard) gallery.focus({ preventScroll: true });

  carouselStatus.textContent = `Pieza ${index + 1} de ${visibleCards.length}: ${active.querySelector('h3').textContent}`;
  if (!reducedMotion.matches && track.animate) {
    track.animate([{ opacity: .8 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
  }
}

function applyFilter(filter) {
  const category = filter.dataset.filter;
  visibleCards = cards.filter(card => category === 'todos' || card.dataset.category.split(' ').includes(category));
  cards.forEach(card => { card.hidden = !visibleCards.includes(card); });
  filters.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
  controls = visibleCards.map((card, position) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `Ver ${card.querySelector('h3').textContent}, pieza ${position + 1} de ${visibleCards.length}`);
    button.addEventListener('click', () => select(position));
    return button;
  });
  dots.replaceChildren(...controls);
  previous.disabled = next.disabled = visibleCards.length < 2;
  select(0);
}

filters.forEach(filter => filter.addEventListener('click', () => applyFilter(filter)));
previous.addEventListener('click', () => select(index - 1));
next.addEventListener('click', () => select(index + 1));
gallery.addEventListener('keydown', event => {
  const positions = {
    ArrowLeft: index - 1,
    ArrowRight: index + 1,
    Home: 0,
    End: visibleCards.length - 1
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
  if (!start || visibleCards.length < 2) return;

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

applyFilter(filters[0]);

const catalogDialog = document.querySelector('#catalog-dialog');
const catalogTitle = document.querySelector('#catalog-dialog-title');
const catalogDescription = document.querySelector('#catalog-dialog-description');
const catalogInfo = document.querySelector('#catalog-dialog-info');
let catalogTrigger;

function openCatalogDialog(trigger, title, description, info) {
  catalogTrigger = trigger;
  catalogTitle.textContent = title;
  catalogDescription.textContent = description;
  catalogInfo.textContent = info;
  catalogDialog.showModal();
}

catalogDialog.addEventListener('close', () => catalogTrigger.focus());
document.querySelector('#obras').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const card = button.closest('#track figure');

  if (button.matches('[data-detail], [data-consult]')) {
    const title = card.querySelector('h3').textContent;
    const description = button.matches('[data-detail]')
      ? card.querySelector('.product-description').textContent
      : `Encontrá el perfil de Vibración Cinética en TikTok y mencioná «${title}» al consultar.`;
    const price = card.querySelector('.product-price strong').textContent;
    const priceType = card.querySelector('.product-price span').textContent;
    openCatalogDialog(button, title, description, `${price} · ${priceType}. Disponibilidad y pago por confirmar.`);
  }
  if (button.matches('[data-payment]')) {
    openCatalogDialog(button, 'Medios de pago', 'Consultá los medios disponibles en el perfil de Vibración Cinética.', 'Yape y otros medios están por confirmar. La galería no procesa pagos.');
  }
  if (button.matches('[data-custom]')) {
    openCatalogDialog(button, 'Pieza personalizada', 'Contá en TikTok qué espacio, viaje o recuerdo te gustaría convertir en una pieza cinética.', 'La posibilidad de realizarla y su precio se confirman por consulta.');
  }
});

document.querySelector("[data-pendulos]").addEventListener("click",()=>show("Péndulos y Mandalas","Kit Espiral Cinético — S/ 40 (precio piloto informado). Espiral, esfera, base LED pequeña de madera y lámpara. Disponibilidad por confirmar; compra no habilitada."));
