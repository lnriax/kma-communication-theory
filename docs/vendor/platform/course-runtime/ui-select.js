import { createSvgIcon, el } from './dom-safe.js';

const openSelectClosers = new Map();
let globalListenersAttached = false;

function ensureGlobalListeners() {
  if (globalListenersAttached || typeof document === 'undefined') return;
  globalListenersAttached = true;

  document.addEventListener('pointerdown', (e) => {
    for (const [root, closeFn] of openSelectClosers.entries()) {
      if (!root.contains(e.target)) {
        closeFn(false);
      }
    }
  });
}

export function closeAllCustomSelects(exceptRoot = null) {
  for (const [root, closeFn] of [...openSelectClosers.entries()]) {
    if (root !== exceptRoot) {
      closeFn(false);
    }
  }
}

/**
 * Reusable accessible Fluent-style custom select component replacing native OS <select>.
 * Supports combobox/listbox ARIA semantics, keyboard navigation, drop-up flip,
 * light/dark semantic styling, and `.value` property parity.
 */
export function createCustomSelect({
  id,
  ariaLabel,
  options = [],
  value = '',
  onChange = null,
  maxWidth = '',
  className = ''
}) {
  ensureGlobalListeners();

  const normalized = (options || []).map((opt) => ({
    value: String(opt?.value ?? ''),
    label: String(opt?.label ?? opt?.text ?? opt?.value ?? '')
  }));

  let currentValue = normalized.some((o) => o.value === String(value))
    ? String(value)
    : (normalized[0]?.value ?? '');

  const menuId = id ? `${id}-menu` : `custom-select-menu-${Math.random().toString(36).slice(2, 8)}`;

  const valueLabel = el('span', { className: 'custom-select-value' });
  const chevronWrap = el('span', { className: 'custom-select-chevron', 'aria-hidden': 'true' }, createSvgIcon('chevronDown', 15));

  const trigger = el('button', {
    id: id || null,
    type: 'button',
    className: 'custom-select-trigger',
    role: 'combobox',
    'aria-haspopup': 'listbox',
    'aria-expanded': 'false',
    'aria-controls': menuId,
    'aria-label': ariaLabel || 'Chọn một tùy chọn'
  }, [valueLabel, chevronWrap]);

  const menu = el('div', {
    id: menuId,
    className: 'custom-select-menu is-hidden',
    role: 'listbox',
    'aria-label': ariaLabel || 'Danh sách lựa chọn',
    tabindex: '-1'
  });

  const root = el('div', {
    className: ['custom-select', className].filter(Boolean).join(' '),
    style: maxWidth ? `max-width:${maxWidth}` : null,
    'data-custom-select': 'true'
  }, [trigger, menu]);

  let isOpen = false;
  const optionButtons = [];

  function syncVisualSelection() {
    const selectedOpt = normalized.find((o) => o.value === currentValue) || normalized[0] || { value: '', label: '' };
    valueLabel.textContent = selectedOpt.label;
    for (const btn of optionButtons) {
      const selected = btn.getAttribute('data-value') === selectedOpt.value;
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
      btn.classList.toggle('is-selected', selected);
    }
  }

  function closeMenu(restoreFocus = false) {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove('is-open', 'is-dropup');
    trigger.setAttribute('aria-expanded', 'false');
    menu.classList.add('is-hidden');
    openSelectClosers.delete(root);
    if (restoreFocus) trigger.focus();
  }

  function openMenu(focusTarget = 'selected') {
    if (!normalized.length) return;
    closeAllCustomSelects(root);
    isOpen = true;
    root.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
    menu.classList.remove('is-hidden');

    const rect = trigger.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    if (spaceBelow < 220 && spaceAbove > spaceBelow) {
      root.classList.add('is-dropup');
    } else {
      root.classList.remove('is-dropup');
    }

    openSelectClosers.set(root, closeMenu);

    let targetIdx = optionButtons.findIndex((b) => b.getAttribute('data-value') === currentValue);
    if (focusTarget === 'first' || targetIdx < 0) targetIdx = 0;
    else if (focusTarget === 'last') targetIdx = optionButtons.length - 1;

    const btnToFocus = optionButtons[targetIdx];
    if (btnToFocus) {
      btnToFocus.focus({ preventScroll: true });
      btnToFocus.scrollIntoView({ block: 'nearest' });
    }
  }

  function selectValue(nextVal, emitChange = true) {
    const strVal = String(nextVal);
    if (!normalized.some((o) => o.value === strVal)) return;
    const changed = currentValue !== strVal;
    currentValue = strVal;
    syncVisualSelection();
    closeMenu(true);
    if (emitChange && changed && typeof onChange === 'function') {
      onChange({ target: root, value: currentValue });
    }
  }

  for (const opt of normalized) {
    const optBtn = el('button', {
      type: 'button',
      className: 'custom-select-option',
      role: 'option',
      'data-value': opt.value,
      'aria-selected': opt.value === currentValue ? 'true' : 'false'
    }, [
      el('span', { className: 'custom-select-option-label', text: opt.label }),
      el('span', { className: 'custom-select-option-check', 'aria-hidden': 'true' }, createSvgIcon('check', 14))
    ]);

    optBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectValue(opt.value, true);
    });

    optBtn.addEventListener('keydown', (e) => {
      const idx = optionButtons.indexOf(optBtn);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = optionButtons[(idx + 1) % optionButtons.length];
        next?.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = optionButtons[(idx - 1 + optionButtons.length) % optionButtons.length];
        prev?.focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        optionButtons[0]?.focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        optionButtons[optionButtons.length - 1]?.focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeMenu(true);
      } else if (e.key === 'Tab') {
        closeMenu(false);
      }
    });

    optionButtons.push(optBtn);
    menu.appendChild(optBtn);
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isOpen) closeMenu(false);
    else openMenu('selected');
  });

  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      openMenu('selected');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      openMenu('last');
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (isOpen) closeMenu(true);
      else openMenu('selected');
    } else if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      e.stopPropagation();
      closeMenu(true);
    }
  });

  const valueDescriptor = {
    get() {
      return currentValue;
    },
    set(v) {
      const next = String(v ?? '');
      if (normalized.some((o) => o.value === next)) {
        currentValue = next;
        syncVisualSelection();
      }
    },
    enumerable: true,
    configurable: true
  };
  Object.defineProperty(root, 'value', valueDescriptor);
  Object.defineProperty(trigger, 'value', valueDescriptor);

  syncVisualSelection();
  return root;
}
