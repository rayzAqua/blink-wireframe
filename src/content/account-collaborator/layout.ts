import type { Block, EnvironmentId, Flow, ListRowSpec, Screen, Tone } from '../../domain/types.ts';
import { bar, buttons } from '../helpers.ts';

export const act = (label: string, goto: string) => buttons({ label, goto });
export const submit = (label: string, goto: string, ...requiresFilled: string[]) =>
  buttons({ label, goto, requiresFilled });
export const choices = (...options: [string, string][]) =>
  buttons(...options.map(([label, goto]) => ({ label, goto })));
export const input = (label: string, value?: string, helper?: string): Block => ({
  type: 'field',
  kind: 'input',
  label,
  value,
  helper,
});
export const password = (label: string): Block => ({
  type: 'field',
  kind: 'input',
  inputType: 'password',
  label,
  placeholder: 'Nhập mật khẩu',
});
export const select = (label: string, ...options: string[]): Block => ({
  type: 'field',
  kind: 'select',
  label,
  options,
});
export const check = (label: string): Block => ({ type: 'field', kind: 'checkbox', label });
export const info = (...rows: [string, string][]): Block => ({
  type: 'keyValue',
  rows: rows.map(([label, value]) => ({ label, value })),
});
export const menu = (...rows: ListRowSpec[]): Block => ({ type: 'listGroup', rows });
export const alert = (title: string, text: string, variant: Tone = 'warning'): Block => ({
  type: 'alert',
  variant,
  title,
  text,
});
export const empty = (title: string, text: string): Block => ({ type: 'empty', title, text });
export const confirm = (title: string, text: string, ...options: [string, string][]): Block => ({
  type: 'modal',
  title,
  blocks: [{ type: 'text', text }],
  buttons: options.map(([label, goto], index) => ({
    label,
    goto,
    variant: index === 0 ? 'danger' : 'secondary',
  })),
});

interface ScreenSpec {
  id: string;
  title: string;
  from: string;
  goal: string;
  data: string[];
  action: string;
  next?: string;
  errors?: string[];
  layout: Block[];
  environment?: EnvironmentId;
  previewUrl?: string;
  actor?: string;
  back?: boolean;
}

export function flow(
  id: string,
  title: string,
  resource: string,
  summary: string,
  role: 'blink-common' | 'collaborator',
  steps: ScreenSpec[],
  section: Flow['section'] = 'account',
): Flow {
  const actor = role === 'collaborator' ? 'Cộng tác viên Blink' : 'Người dùng Blink';
  const screens: Screen[] = steps.map((step) => ({
    id: step.id,
    title: step.title,
    environment: step.environment ?? 'FLUTTER_APP',
    previewUrl: step.previewUrl,
    actor: step.actor ?? actor,
    entryPoint: step.from,
    objective: step.goal,
    visibleData: step.data,
    primaryAction: step.action,
    nextScreen: step.next,
    errorsOrOutcomes: step.errors,
    layout: [bar(step.title, step.back ?? step.environment !== 'TRANSITION'), ...step.layout],
  }));
  return {
    id,
    title,
    source: `docs/wireframes/blink/${resource}.md`,
    summary,
    role,
    section,
    actors: [...new Set(screens.map((screen) => screen.actor))],
    environments: [
      ...new Set<EnvironmentId>([...screens.map((screen) => screen.environment), 'REACT_PWA']),
    ],
    screens,
  };
}
