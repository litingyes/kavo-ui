import { formDataToValues, type FormValues } from '../form/context';

export function normalizeMessages(result: string | string[] | null | void | undefined): string[] {
  if (!result) return [];
  return Array.isArray(result) ? result.filter(Boolean) : [result];
}

export function isFilledValue(value: unknown): boolean {
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === 'string') return value.length > 0;
  return value !== undefined && value !== null && value !== false;
}

export function serializeValue(value: unknown): string {
  return JSON.stringify(value ?? null);
}

function getControl(
  root: HTMLElement | null,
): HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null {
  return (
    root?.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      'input:not([type="hidden"]), select, textarea',
    ) ?? null
  );
}

export function readControlValue(root: HTMLElement | null, name?: string): unknown {
  if (!root) return undefined;

  const form = root.closest('form');
  if (form instanceof HTMLFormElement && name) {
    const values = new FormData(form).getAll(name);
    if (values.length > 0) return values.length === 1 ? values[0] : values;
  }

  // Select and other popup controls expose their value as a contract hook
  // instead of a native input value.
  const selectTrigger = root.querySelector<HTMLElement>('[data-kavo-select-trigger]');
  if (selectTrigger) return selectTrigger.dataset.value ?? undefined;

  const control = getControl(root);
  if (!control) return undefined;

  if (control instanceof HTMLInputElement) {
    if (control.type === 'checkbox') return control.checked ? control.value || 'on' : undefined;
    if (control.type === 'radio') return control.checked ? control.value : undefined;
    return control.value;
  }

  if (control instanceof HTMLSelectElement && control.multiple) {
    return Array.from(control.selectedOptions).map((option) => option.value);
  }

  return control.value;
}

export function readFormValues(root: HTMLElement | null): FormValues {
  const form = root?.closest('form');
  return form instanceof HTMLFormElement ? formDataToValues(new FormData(form)) : {};
}

export function focusFirstControl(root: HTMLElement | null): void {
  const control =
    getControl(root) ?? root?.querySelector<HTMLElement>('[data-kavo-select-trigger]') ?? null;
  control?.focus();
}
