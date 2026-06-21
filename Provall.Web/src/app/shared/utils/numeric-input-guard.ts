import { normalizeToWesternDigits, parseLocalizedNumber } from './arabic-numeric.util';

let initialized = false;

function isNumericInput(target: EventTarget | null): target is HTMLInputElement {
  return target instanceof HTMLInputElement && target.type === 'number';
}

function isDecimalInput(target: HTMLInputElement): boolean {
  return target.getAttribute('inputmode') === 'decimal' || target.hasAttribute('provallNumericInput');
}

function normalizeNumericInputValue(raw: string): string {
  return normalizeToWesternDigits(raw).replace(/[^\d.\-]/g, '');
}

function prepareNumericInput(input: HTMLInputElement): void {
  if (input.type === 'number') {
    input.type = 'text';
  }

  input.setAttribute('inputmode', 'decimal');
}

export function initNumericInputGuards(): void {
  if (initialized || typeof document === 'undefined') {
    return;
  }

  initialized = true;

  document.addEventListener(
    'focusin',
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) {
        return;
      }

      if (target.type === 'number' || target.hasAttribute('provallNumericInput')) {
        prepareNumericInput(target);
      }
    },
    true
  );

  document.addEventListener(
    'input',
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement) || !isDecimalInput(target)) {
        return;
      }

      const normalized = normalizeNumericInputValue(target.value);
      if (normalized === target.value) {
        return;
      }

      target.value = normalized;
      target.dispatchEvent(new Event('input', { bubbles: true }));
    },
    true
  );

  document.addEventListener(
    'blur',
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement) || !isDecimalInput(target)) {
        return;
      }

      const parsed = parseLocalizedNumber(target.value);
      if (parsed === null) {
        return;
      }

      const normalized = String(parsed);
      if (normalized !== target.value) {
        target.value = normalized;
        target.dispatchEvent(new Event('input', { bubbles: true }));
      }
    },
    true
  );

  document.addEventListener(
    'wheel',
    (event) => {
      if (isNumericInput(event.target) && document.activeElement === event.target) {
        event.preventDefault();
      }
    },
    { passive: false, capture: true }
  );

  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') {
        return;
      }

      if (isNumericInput(event.target)) {
        event.preventDefault();
      }
    },
    true
  );
}
