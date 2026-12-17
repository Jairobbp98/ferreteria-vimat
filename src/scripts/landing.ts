import { business, whatsappLink } from '../data/business';

const storageKey = 'vimat:cotizacion:v1';
const maxQuantity = 999;

const stripAccents = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

export function initLanding() {
  initMenu();
  initCatalog();
  initQuote();
}

function initMenu() {
  const menu = document.querySelector<HTMLDetailsElement>('#menu-movil');
  menu?.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('nav a')) menu.open = false;
  });
  menu?.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary')?.focus();
  });
}

function initCatalog() {
  const controls = document.querySelector<HTMLElement>('[data-catalog-controls]');
  const search = document.querySelector<HTMLInputElement>('#buscar-producto');
  const category = document.querySelector<HTMLSelectElement>('#filtrar-categoria');
  const brand = document.querySelector<HTMLSelectElement>('#filtrar-marca');
  const results = document.querySelector<HTMLElement>('#resultados-productos');
  const empty = document.querySelector<HTMLElement>('#sin-productos');
  if (!controls || !search || !category || !results || !empty) return;

  const cards = [...document.querySelectorAll<HTMLElement>('[data-product]')].map((card) => ({
    card,
    text: stripAccents(card.dataset.search ?? ''),
  }));

  function assignCategory(value: string | null) {
    if (!category) return;
    category.value = [...category.options].some((option) => option.value === value) ? (value ?? '') : '';
  }

  function filter() {
    if (!search || !category || !results || !empty) return;
    const words = stripAccents(search.value).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const { card, text } of cards) {
      const matches = words.every((word) => text.includes(word)) &&
        (!category.value || card.dataset.category === category.value) &&
        (!brand?.value || card.dataset.brand === brand.value);
      card.hidden = !matches;
      if (matches) count += 1;
    }
    empty.hidden = count > 0;
    results.textContent = count === 1 ? '1 resultado' : `${count} resultados`;
  }

  assignCategory(new URL(location.href).searchParams.get('categoria'));
  controls.hidden = false;
  filter();
  search.addEventListener('input', filter);
  brand?.addEventListener('change', filter);
  category.addEventListener('change', () => {
    const url = new URL(location.href);
    if (category.value) url.searchParams.set('categoria', category.value);
    else url.searchParams.delete('categoria');
    history.replaceState(null, '', url);
    filter();
  });

  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-category-link]')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      assignCategory(link.dataset.categoryLink ?? '');
      search.value = '';
      if (brand) brand.value = '';
      history.pushState(null, '', link.href);
      filter();
      const heading = document.querySelector<HTMLElement>('#titulo-productos');
      heading?.setAttribute('tabindex', '-1');
      heading?.focus({ preventScroll: true });
      controls.closest('section')?.scrollIntoView();
    });
  }

  window.addEventListener('popstate', () => {
    assignCategory(new URL(location.href).searchParams.get('categoria'));
    filter();
  });
}

function initQuote() {
  const form = document.querySelector<HTMLFormElement>('#form-cotizacion');
  const list = document.querySelector<HTMLUListElement>('#lista-cotizacion');
  const empty = document.querySelector<HTMLElement>('#lista-vacia');
  const total = document.querySelector<HTMLElement>('#total-cotizacion');
  const status = document.querySelector<HTMLElement>('#estado-cotizacion');
  const error = document.querySelector<HTMLElement>('#error-cotizacion');
  const message = document.querySelector<HTMLTextAreaElement>('#mensaje-cotizacion');
  const fallback = document.querySelector<HTMLElement>('#whatsapp-sin-formulario');
  const template = document.querySelector<HTMLTemplateElement>('#item-cotizacion');
  if (!form || !list || !empty || !total || !status || !error || !message || !fallback || !template) return;

  const cards = [...document.querySelectorAll<HTMLElement>('[data-product]')];
  const names = new Map(cards.flatMap(({ dataset }) => dataset.product && dataset.name ? [[dataset.product, dataset.name]] : []));
  const badges = document.querySelectorAll<HTMLElement>('[data-quote-count]');
  let quantities = restore();

  function restore() {
    const restored = new Map<string, number>();
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      if (!Array.isArray(raw)) return restored;
      for (const entry of raw) {
        if (!Array.isArray(entry)) continue;
        const [id, quantity] = entry;
        if (typeof id === 'string' && names.has(id) &&
          typeof quantity === 'number' && Number.isInteger(quantity) && quantity > 0) {
          restored.set(id, Math.min(quantity, maxQuantity));
        }
      }
    } catch {
      // Storage may be disabled or contain an earlier, incompatible draft.
    }
    return restored;
  }

  function render() {
    if (!list || !empty || !total || !template) return;
    const fragment = document.createDocumentFragment();
    for (const [id, quantity] of quantities) {
      const item = template.content.firstElementChild?.cloneNode(true);
      if (!(item instanceof HTMLElement)) continue;
      const name = names.get(id) ?? '';
      item.dataset.id = id;
      const itemName = item.querySelector('[data-item-name]');
      const itemQuantity = item.querySelector('[data-item-quantity]');
      if (itemName) itemName.textContent = name;
      if (itemQuantity) itemQuantity.textContent = String(quantity);
      for (const button of item.querySelectorAll<HTMLButtonElement>('button')) {
        const action = button.dataset.quantity;
        const actionLabel = action === 'remove' ? 'Quitar' : action === 'increase' ? 'Aumentar cantidad de' : 'Reducir cantidad de';
        button.setAttribute('aria-label', `${actionLabel} ${name}`);
        button.disabled = (action === 'decrease' && quantity === 1) || (action === 'increase' && quantity === maxQuantity);
      }
      fragment.append(item);
    }
    list.replaceChildren(fragment);
    list.hidden = quantities.size === 0;
    empty.hidden = quantities.size > 0;
    total.textContent = quantities.size === 1 ? '/ 1 producto' : `/ ${quantities.size} productos`;
    for (const badge of badges) {
      badge.hidden = quantities.size === 0;
      badge.textContent = String(quantities.size);
    }
  }

  function clearError() {
    if (!message || !error) return;
    message.removeAttribute('aria-invalid');
    message.setAttribute('aria-describedby', 'nota-cotizacion');
    error.hidden = true;
  }

  function update(id: string, quantity: number) {
    if (!names.has(id)) return;
    if (quantity > 0) quantities.set(id, Math.min(quantity, maxQuantity));
    else quantities.delete(id);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...quantities]));
    } catch {
      // The quote still works in memory when storage is unavailable.
    }
    clearError();
    render();
  }

  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-add]')) {
    button.hidden = false;
    button.addEventListener('click', () => {
      const id = button.dataset.add ?? '';
      const quantity = quantities.get(id) ?? 0;
      if (quantity >= maxQuantity) {
        status.textContent = `Alcanzaste el máximo de ${maxQuantity} unidades para ${names.get(id)}.`;
        return;
      }
      update(id, quantity + 1);
      status.textContent = `${names.get(id)}: ${quantity + 1} en tu cotización.`;
    });
  }
  document.querySelectorAll<HTMLElement>('[data-catalog-fallback]').forEach((link) => { link.hidden = true; });

  list.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const id = target.closest<HTMLElement>('[data-id]')?.dataset.id ?? '';
    const action = target.dataset.quantity;
    const current = quantities.get(id);
    if (!current) return;
    const quantity = action === 'remove' ? 0 : current + (action === 'increase' ? 1 : -1);
    update(id, quantity);
    status.textContent = quantity ? `${names.get(id)}: ${quantity} unidades.` : `${names.get(id)} se quitó de tu lista.`;
    const row = [...list.children].find((item) => item instanceof HTMLElement && item.dataset.id === id);
    const next = row?.querySelector<HTMLButtonElement>(`[data-quantity="${action}"]:not(:disabled)`) ??
      row?.querySelector<HTMLButtonElement>('button:not(:disabled)') ??
      list.querySelector<HTMLButtonElement>('button:not(:disabled)') ?? message;
    next.focus();
  });

  message.addEventListener('input', clearError);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const details = message.value.trim();
    if (!quantities.size && !details) {
      error.hidden = false;
      message.setAttribute('aria-invalid', 'true');
      message.setAttribute('aria-describedby', 'error-cotizacion nota-cotizacion');
      message.focus();
      return;
    }
    const data = new FormData(form);
    const name = String(data.get('nombre') ?? '').trim();
    const items = [...quantities].map(([id, quantity]) => `• ${quantity} × ${names.get(id)}`);
    const text = [
      `Hola, ${business.name}. Quisiera solicitar una cotización.`,
      name && `Mi nombre es ${name}.`,
      items.length && `Productos:\n${items.join('\n')}`,
      details && `Mensaje: ${details}`,
      '¿Me pueden confirmar precio y disponibilidad? Gracias.',
    ].filter(Boolean).join('\n\n');
    location.assign(whatsappLink(text));
  });

  window.addEventListener('storage', (event) => {
    if (event.key !== storageKey && event.key !== null) return;
    quantities = restore();
    render();
  });
  render();
  form.hidden = false;
  fallback.hidden = true;
}
