import type { Block, ButtonSpec, Flow, Screen } from '../../domain/types.ts';
import { bar, buttons } from '../helpers.ts';

export const action = (label: string, goto: string, variant: ButtonSpec['variant'] = 'primary'): ButtonSpec =>
  ({ label, goto, variant });

export const field = (label: string, value?: string, helper?: string): Block =>
  ({ type: 'field', kind: 'input', label, value, helper });

export const select = (label: string, ...options: string[]): Block =>
  ({ type: 'field', kind: 'select', label, value: options[0], options });

export const note = (text: string, variant: 'info' | 'warning' | 'danger' | 'success' = 'info'): Block =>
  ({ type: 'alert', text, variant });

export const details = (...rows: [string, string][]): Block =>
  ({ type: 'keyValue', rows: rows.map(([label, value]) => ({ label, value })) });

export const reason = (helper = 'Bắt buộc nhập lý do.'): Block =>
  ({ type: 'field', kind: 'textarea', label: 'Lý do', helper });

export const table = (columns: string[], ...rows: string[][]): Block =>
  ({ type: 'table', columns, rows });

type AdminScreen = Pick<Screen, 'id' | 'title' | 'entryPoint' | 'objective' | 'visibleData' | 'errorsOrOutcomes' | 'auditNote'> & {
  blocks: Block[];
  actions: [ButtonSpec, ...ButtonSpec[]];
};

export function adminScreen({ blocks, actions, ...screen }: AdminScreen): Screen {
  const [primary, ...secondary] = actions;
  return {
    ...screen,
    actor: 'Blink Admin',
    environment: 'ADMIN_UI',
    primaryAction: primary.label,
    secondaryActions: secondary.map((button) => button.label),
    nextScreen: primary.goto,
    layout: [bar(screen.title, false), ...blocks, buttons(...actions)],
  };
}

export function adminFlow(id: string, title: string, area: string, summary: string, screens: Screen[]): Flow {
  return {
    id, title, summary, screens,
    role: 'blink-admin',
    actors: ['Blink Admin'],
    environments: ['ADMIN_UI'],
    source: `docs/wireframes/admin/${area}/blink-admin/${id}.md`,
  };
}
