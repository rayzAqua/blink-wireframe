import type { ButtonSpec } from './types.ts';

/** Parses whole-đồng amounts, with optional Vietnamese grouping and currency suffix. */
export function vnd(raw = ''): number | undefined {
  const value = raw.trim().replace(/\s*(?:₫|đ|VND)$/i, '');
  if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)$/.test(value)) {
    return undefined;
  }
  const amount = Number(value.replace(/[.\s]/g, ''));
  return Number.isSafeInteger(amount) ? amount : undefined;
}

export function totalVnd(values: string[]): number | undefined {
  let total = 0;
  for (const raw of values) {
    const amount = vnd(raw);
    if (amount === undefined) return undefined;
    total += amount;
  }
  return Number.isSafeInteger(total) ? total : undefined;
}

export function actionDisabled(
  button: ButtonSpec,
  fields: Record<string, string>,
  checks: Record<string, boolean>,
): boolean {
  const missing = (label: string) => !fields[label]?.trim();
  const selection = button.requiresSelection;
  const conditional = button.requiresFilledWhen;
  const zero = button.requiresReasonForZero;
  const amount = zero ? vnd(fields[zero.amount]) : undefined;

  return (
    (!button.goto && !button.feedback && !button.copyText) ||
    Boolean(button.requiresChecked?.some(label => !checks[label])) ||
    Boolean(button.requiresFilled?.some(missing)) ||
    Boolean(button.requiresMoney && totalVnd(button.requiresMoney.map(label => fields[label])) === undefined) ||
    Boolean(selection && fields[selection.field] !== selection.value) ||
    Boolean(conditional && fields[conditional.field] === conditional.value && missing(conditional.required)) ||
    Boolean(zero && (amount === undefined || (amount === 0 && missing(zero.reason))))
  );
}
