export function el(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) {
    if (value === null || value === undefined || value === false) continue;
    if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === 'className') node.className = value;
    else if (['checked', 'disabled', 'selected', 'value', 'tabIndex', 'open'].includes(key)) node[key] = value;
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

export function inline(text) {
  const fragment = document.createDocumentFragment();
  for (const part of String(text).split(/(`[^`]+`|\*\*[^*]+\*\*)/g)) {
    fragment.append(part.startsWith('`') && part.endsWith('`') ? el('code', {}, part.slice(1, -1))
      : part.startsWith('**') && part.endsWith('**') ? el('strong', {}, part.slice(2, -2))
        : document.createTextNode(part));
  }
  return fragment;
}

export function icon(name, className = '') {
  const paths = {
    home: 'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
    practice: 'M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4Zm16 0h-4a3 3 0 0 0-3 3v14a4 4 0 0 1 4-3h3Z',
    exam: 'M9 3h6v3H9ZM7 5H5v16h14V5h-2M8 11h8M8 15h5',
    review: 'M20 7v5h-5M20 12a8 8 0 1 0-2 6M20 12l-4-4',
    arrow: 'M5 12h14m-5-5 5 5-5 5',
    clock: 'M12 8v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
    flag: 'M5 21V4m0 0c5-5 9 5 14 0v10c-5 5-9-5-14 0',
    check: 'm5 12 4 4L19 6',
    cloud: 'M7 18a5 5 0 1 1 1-10 6 6 0 0 1 11 2 4 4 0 0 1-1 8Z',
    close: 'm6 6 12 12M6 18 18 6',
    history: 'M3 3v6h6M3 9a9 9 0 1 1 0 6m9-8v6l4 2',
  };
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  for (const [key, value] of Object.entries({ viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', class: `icon ${className}` })) svg.setAttribute(key, value);
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', paths[name] ?? paths.practice);
  svg.append(path);
  return svg;
}

export function button(text, onClick, className = 'button') {
  return el('button', { type: 'button', className, onClick }, text);
}

export function percent(numerator, denominator) {
  return denominator ? `${Math.round(numerator / denominator * 100)}%` : '—';
}

export function duration(seconds) {
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, '0')}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

export function confirmAction({ title, description, confirmText = '确认', onConfirm }) {
  const previous = document.activeElement;
  const dialog = el('dialog', { className: 'confirm-dialog', 'aria-labelledby': 'dialog-heading' },
    el('h2', { id: 'dialog-heading' }, title), el('p', {}, description),
    el('div', { className: 'dialog-actions' },
      button('返回', () => dialog.close(), 'button secondary'),
      button(confirmText, () => { dialog.close(); onConfirm(); }, 'button'),
    ));
  dialog.addEventListener('close', () => { dialog.remove(); if (previous?.isConnected) previous.focus(); });
  document.body.append(dialog);
  dialog.showModal();
}
