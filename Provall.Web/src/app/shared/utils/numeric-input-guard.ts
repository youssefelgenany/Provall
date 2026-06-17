let initialized = false;

function isNumericInput(target: EventTarget | null): target is HTMLInputElement {
  return target instanceof HTMLInputElement && target.type === 'number';
}

export function initNumericInputGuards(): void {
  if (initialized || typeof document === 'undefined') {
    return;
  }

  initialized = true;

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
