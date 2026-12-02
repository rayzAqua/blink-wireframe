import type { Block, ButtonSpec, EnvironmentId, Screen } from '../../domain/types.ts';

export const branch = 'Blink Nguyễn Trãi';
export const platforms: EnvironmentId[] = ['FLUTTER_APP', 'REACT_PWA'];

export function data(...pairs: [string, string][]): Block {
  return { type: 'keyValue', rows: pairs.map(([label, value]) => ({ label, value })) };
}

export function actions(...links: [string, string | undefined, Omit<ButtonSpec, 'label' | 'goto' | 'variant'>?][]): Block {
  return {
    type: 'actions',
    buttons: links.map(([label, goto, options], index) => ({
      label, goto, variant: index === 0 ? 'primary' : 'secondary', ...options,
    })),
  };
}

export function rows(...links: [string, string, string?][]): Block {
  return {
    type: 'listGroup',
    rows: links.map(([title, description, goto]) => ({ title, description, goto, chevron: !!goto })),
  };
}

export function field(label: string, value = '', options?: string[]): Block {
  return { type: 'field', label, value, kind: options ? 'select' : 'input', options };
}

export function p201Schedule(target: string): [string, string, string?][] {
  return [
    ['19:00–23:00 · Đang sử dụng', 'BBN-184 · Minh Anh', target],
    ['23:30–01:30 · Đã xác nhận', 'Chỉ xem khung giờ'],
    ['02:00–03:00 · Chờ xác nhận', 'Chỉ xem khung giờ'],
  ];
}

export function roomCard(title: string, description: string, goto: string | undefined, schedule: [string, string, string?][]): Block {
  return {
    type: 'roomCard', title, description, goto,
    schedule: schedule.map(([title, description, goto]) => ({ title, description, goto })),
  };
}

export function alert(text: string, variant: 'warning' | 'danger' | 'info' = 'warning'): Block {
  return { type: 'alert', variant, text };
}

type Details = Pick<Screen, 'id' | 'title' | 'entryPoint' | 'visibleData' | 'primaryAction'> & {
  errorsOrOutcomes?: string[];
  nextScreen?: string;
  environment?: EnvironmentId;
  actor?: string;
};

export function screen(details: Details, ...layout: Block[]): Screen {
  const { environment = 'REACT_PWA', actor = 'Nhân sự theo quyền tại cơ sở', ...rest } = details;
  return {
    ...rest, environment, actor,
    objective: details.title,
    layout: [{ type: 'appBar', title: details.title, back: true }, ...layout],
  };
}
