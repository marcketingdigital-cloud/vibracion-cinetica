'use strict';
const menu=document.querySelector('#menu'),nav=document.querySelector('#navlinks');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.matches('a,button'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});matchMedia('(min-width:851px)').addEventListener('change',closeMenu);
const modal=document.querySelector('#modal');let lastFocus;function show(title,body){lastFocus=document.activeElement;document.querySelector('#modalTitle').textContent=title;document.querySelector('#modalBody').textContent=body;modal.showModal()};modal?.addEventListener('close',()=>lastFocus?.focus());document.querySelectorAll('[data-place]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.place,b.dataset.story+' Texto editorial preliminar; relato completo pendiente de validación.')));
const track = document.querySelector('#track');
const gallery = document.querySelector('#galeria');
const gridCatalog = gallery.dataset.catalogMode === 'grid';
const cards = catalogProducts.map((product, i) => catalogCard(product, i, gridCatalog));
track.append(...cards);
const dots = document.querySelector('#dots');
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
  if (gridCatalog) {
    carouselStatus.textContent = `${visibleCards.length} productos en esta categoría.`;
    return;
  }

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
previous?.addEventListener('click', () => select(index - 1));
next?.addEventListener('click', () => select(index + 1));
gallery.addEventListener('keydown', event => {
  if (gridCatalog) return;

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
  if (gridCatalog || !start || visibleCards.length < 2) return;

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
const catalogContact = catalogDialog.querySelector('[data-catalog-contact]');
const whatsapp = /^[1-9]\d{7,14}$/.test(catalogConfig.whatsapp) ? catalogConfig.whatsapp : null;
const whatsappIcon = '<svg class="vc-wa-icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12.04 2a9.84 9.84 0 0 0-8.54 14.73L2 22l5.41-1.42A9.85 9.85 0 1 0 12.04 2Zm0 17.95a8.1 8.1 0 0 1-4.12-1.12l-.3-.18-3.21.84.86-3.13-.2-.32a8.12 8.12 0 1 1 6.97 3.91Zm4.45-6.06c-.24-.12-1.45-.72-1.68-.8-.23-.08-.39-.12-.55.12-.16.24-.63.8-.78.96-.14.16-.29.18-.53.06-.24-.12-1.03-.38-1.97-1.22a7.4 7.4 0 0 1-1.36-1.69c-.14-.24-.01-.37.11-.49.11-.11.24-.29.37-.43.12-.14.16-.24.24-.41.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.43.06-.66.3-.23.24-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.65 4.2 3.71.59.25 1.04.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.45-.6 1.66-1.17.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28Z"/></svg>';
if (whatsapp) {
  const quick = document.createElement('a');
  quick.className = 'vc-wa-float';
  quick.href = 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent('Hola Jorge, vi Vibración Cinética y quisiera consultar por tus obras.');
  quick.target = '_blank';
  quick.rel = 'noopener noreferrer';
  quick.setAttribute('aria-label','Consultar a Jorge por WhatsApp (abre una nueva pestaña)');
  quick.innerHTML = whatsappIcon + '<span>WhatsApp</span>';
  document.body.append(quick);
}
let catalogTrigger;

function openCatalogDialog(trigger, title, description, info, inquiry) {
  catalogTrigger = trigger;
  catalogDialog.querySelector('.vc-inquiry-image')?.remove();
  const item = catalogProducts.find(p => p.title === title);
  if (item) { const photo = document.createElement('img'); photo.className = 'vc-inquiry-image'; photo.src = 'assets/referencia/' + item.image; photo.alt = item.alt + ' (imagen ilustrativa)'; photo.style.cssText = 'display:block;width:100%;max-height:180px;object-fit:contain;border-radius:12px;margin:0 0 12px'; catalogTitle.before(photo); }
  catalogTitle.textContent = title;
  catalogDescription.textContent = description;
  catalogInfo.textContent = info;
  const message = encodeURIComponent(inquiry || `Hola Jorge, quisiera consultar por: ${title}.`);
  catalogContact.href = whatsapp ? `https://wa.me/${whatsapp}?text=${message}` : catalogConfig.tiktok;
  catalogContact.classList.toggle('vc-wa-contact', Boolean(whatsapp));
  catalogContact.innerHTML = whatsapp ? whatsappIcon + '<span>Consultar por WhatsApp</span>' : 'Ir al perfil de TikTok ↗';
  catalogDialog.showModal();
}

catalogDialog.addEventListener('close', () => catalogTrigger.focus());
document.querySelector('#obras').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const card = button.closest('#track figure');

  if (button.matches('[data-detail]') && card) {
    const title = card.querySelector('h3').textContent;
    const slug = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    location.href = 'producto-' + encodeURIComponent(slug) + '.html';
    return;
  }
  if (button.matches('[data-consult]') && card) {
    const title = card.querySelector('h3').textContent;
    const description = button.matches('[data-detail]')
      ? card.querySelector('.product-description').textContent
      : card.querySelector('.product-description').textContent;
    const price = card.querySelector('.product-price strong').textContent;
    const priceType = card.querySelector('.product-price span').textContent;
    openCatalogDialog(button, title, description, `${price} · ${priceType}. Disponibilidad y pago por confirmar.`, vcProductInquiry(catalogProducts.find(p => p.title === title)));
  }
  if (button.matches('[data-payment]')) {
    openCatalogDialog(button, 'Medios de pago', 'Consultá por los medios de pago disponibles.', 'Yape y otros medios están por confirmar. La galería no procesa pagos.');
  }
  if (button.matches('[data-custom]')) {
    openCatalogDialog(button, 'Pieza personalizada', 'Contá qué espacio, viaje o recuerdo te gustaría convertir en una pieza cinética.', 'La posibilidad de realizarla y su precio se confirman por consulta.');
  }
});

document.querySelector("[data-pendulos]")?.addEventListener("click",()=>show("Péndulos y Mandalas","Kit Espiral Cinético — S/ 40 (precio piloto informado). Espiral, esfera, base LED pequeña de madera y lámpara. Disponibilidad por confirmar; compra no habilitada."));
