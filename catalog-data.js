'use strict';

const catalogConfig = {
  tiktok: 'https://www.tiktok.com/@vibracion_cinetica',
  // Set only after the merchant confirms the international phone number.
  whatsapp: null
};

const catalogProducts = [
  {
    title: 'Kit Espiral Cinético', categories: 'kits lamparas', price: 40,
    image: 'obra1-galeria.webp', alt: 'Escultura circular en la ilustración de referencia',
    description: 'Espiral cinético, esfera decorativa, base LED y lámpara.',
    priceLabel: 'Precio piloto informado'
  },
  {
    title: 'Flor Cinética Solar', categories: 'esculturas', price: 50,
    image: 'obra3.webp', alt: 'Escultura metálica de pétalos abiertos',
    description: 'Pétalos metálicos que recogen la luz en distintos ángulos.',
    priceLabel: 'Precio de referencia'
  },
  {
    title: 'Prisma Cinético', categories: 'decoracion', price: 35,
    image: 'obra2.webp', alt: 'Péndulo suspendido con reflejos de colores',
    description: 'Un prisma facetado que multiplica los reflejos y colores.',
    priceLabel: 'Precio de referencia'
  },
  {
    title: 'Arco Cinético', categories: 'esculturas decoracion', price: 60,
    image: 'obra4-galeria.webp', alt: 'Serie de arcos alineados hacia el horizonte',
    description: 'Arcos concéntricos que enmarcan el paisaje y atraen la mirada.',
    priceLabel: 'Precio de referencia'
  }
];

function catalogCard(product, index, isGrid) {
  const card = document.createElement('figure');
  card.dataset.category = product.categories;
  card.dataset.active = String(index === 0);
  card.innerHTML = `
    <img src="assets/referencia/${product.image}" alt="${product.alt}"${isGrid && index > 0 ? ' loading="lazy" decoding="async"' : ''}>
    <figcaption>
      <h3>${product.title}</h3>
      <p class="product-description">${product.description}</p>
      <p class="product-price"><strong>S/ ${product.price}</strong> <span>${product.priceLabel}</span></p>
      ${isGrid ? '<p class="product-availability">Disponibilidad por confirmar</p>' : ''}
      <div class="product-actions">
        <button class="btn gradient" type="button" data-detail>${isGrid ? '<svg aria-hidden="true"><use href="#live-eye"/></svg>' : ''}Ver producto</button>
        <button class="btn consult" type="button" data-consult>${isGrid ? '<svg aria-hidden="true"><use href="#live-chat"/></svg>' : ''}Consultar</button>
      </div>
    </figcaption>`;
  return card;
}
