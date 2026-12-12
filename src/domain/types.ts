import type { IconName } from './icons.ts';

export type EnvironmentId =
  'FLUTTER_APP' | 'REACT_PWA' | 'WEB_PUBLIC' | 'WEB_AUTHENTICATED' | 'TRANSITION' | 'ADMIN_UI';

export type SectionId =
  | 'start'
  | 'account'
  | 'setup'
  | 'staff'
  | 'branch-plan'
  | 'cashier'
  | 'report';

export type AccessKind = 'public-link' | 'transition' | 'app';
export type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export type RoleId = 'karaoke-owner' | 'blink-admin' | 'blink-staff' | 'cashier' | 'blink-common' | 'collaborator';

export interface Role {
  id: RoleId;
  label: string;
}

export interface Screen {
  id: string;
  title: string;
  environment: EnvironmentId;
  actor: string;
  entryPoint: string;
  objective: string;
  visibleData: string[];
  userInput?: string[];
  primaryAction: string;
  secondaryActions?: string[];
  nextScreen?: string;
  errorsOrOutcomes?: string[];
  auditNote?: string;
  /** Drawn as a real wireframe when present; otherwise the generic mockup is used. */
  layout?: Block[];
  previewUrl?: string;
  previewTimeout?: { afterMs: number; goto: string };
}

export interface Flow {
  id: string;
  title: string;
  role: RoleId;
  section?: SectionId;
  summary: string;
  actors: string[];
  environments: EnvironmentId[];
  screens: Screen[];
  /** Path of the matching document under docs/wireframes/. */
  source: string;
}

export interface ListRowSpec {
  icon?: IconName;
  title: string;
  description?: string;
  badge?: string;
  chevron?: boolean;
  tone?: 'danger';
  disabled?: boolean;
  goto?: string;
}

export interface ButtonSpec {
  label: string;
  requiresChecked?: string[];
  requiresFilled?: string[];
  requiresMoney?: string[];
  requiresReasonForZero?: { amount: string; reason: string };
  requiresSelection?: { field: string; value: string };
  requiresFilledWhen?: { field: string; value: string; required: string };
  feedback?: string;
  copyText?: string;
  carryFields?: string[];
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  goto?: string;
}

/**
 * One piece of a screen layout. `goto` is a screen id of the same flow, or `flow-id/screen-id`
 * for a screen of another flow.
 */
export type AppBarAction = { icon: IconName; label: string } &
  ({ goto: string } | { focusField: string });

export type Block =
  | { type: 'appBar'; title: string; back?: boolean; actions?: AppBarAction[] }
  | {
      type: 'hero';
      title: string;
      verified?: boolean;
      planTag?: string;
      /** Tapping the plan tag opens this screen. */
      planGoto?: string;
      lines?: string[];
      status?: string;
      /** Colour of the status chip; defaults to success. */
      statusTone?: Tone;
      /** Extra button under the card, for example "Đổi chi nhánh". */
      action?: { label: string; goto: string };
      cover?: boolean;
      logo?: boolean;
      goto?: string;
    }
  | {
      type: 'profile';
      name: string;
      subtitle?: string;
      verified?: boolean;
      goto?: string;
    }
  | { type: 'image'; src: string; alt: string }
  | { type: 'heading'; text: string }
  | { type: 'text'; text: string; muted?: boolean }
  | { type: 'keyValue'; rows: { label: string; value: string; totalOf?: string[]; fromField?: string; fallbackWhenBlank?: boolean }[] }
  | { type: 'roomCard'; title: string; description: string; goto?: string; schedule: ListRowSpec[] }
  | { type: 'listGroup'; label?: string; rows: ListRowSpec[] }
  | {
      type: 'field';
      kind: 'input' | 'textarea' | 'select' | 'switch' | 'checkbox' | 'radio';
      label: string;
      inputType?: 'text' | 'password' | 'tel' | 'number' | 'date';
      value?: string;
      placeholder?: string;
      helper?: string;
      error?: string;
      options?: string[];
      disabledOptions?: string[];
      disabled?: boolean;
      checked?: boolean;
    }
  | { type: 'tabs'; items: string[]; active: number; targets?: (string | undefined)[] }
  | { type: 'stepper'; steps: string[]; current: number }
  | { type: 'progress'; label?: string; value: number }
  | {
      type: 'cardList';
      filterField?: string;
      items: {
        title: string;
        subtitle?: string;
        badge?: string;
        tone?: Tone;
        icon?: IconName;
        goto?: string;
      }[];
    }
  | { type: 'table'; columns: string[]; rows: string[][] }
  | {
      type: 'alert';
      variant: Tone;
      title?: string;
      text?: string;
      actionLabel?: string;
      goto?: string;
    }
  | {
      type: 'empty';
      icon?: IconName;
      title: string;
      text?: string;
      actionLabel?: string;
      goto?: string;
    }
  | { type: 'skeleton'; lines?: number }
  | { type: 'actions'; buttons: ButtonSpec[] }
  | { type: 'bottomSheet'; title: string; blocks: Block[] }
  | { type: 'modal'; title: string; blocks: Block[]; buttons?: ButtonSpec[] }
  | { type: 'toast'; text: string };
