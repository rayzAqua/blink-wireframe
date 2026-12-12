import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardBody,
  Checkbox,
  EmptyState,
  Input,
  ListGroup,
  ListRow,
  Progress,
  RadioGroup,
  Select,
  Skeleton,
  Stepper,
  Switch,
  Table,
  Tabs,
  Textarea,
} from '../../../shared/ui';
import type { Block, ButtonSpec, Screen } from '../../../domain/types';
import { actionDisabled, totalVnd } from '../../../domain/preview-actions';
import { RoomScheduleCard } from './RoomScheduleCard';
import { renderIcon } from './icons';

export interface BlockContext {
  screen: Screen;
  flowId: string;
  go: (target: string, fields?: Record<string, string>) => void;
  canGoBack: boolean;
  goBack: () => void;
  focusField: (label: string) => void;
  checks: Record<string, boolean>;
  fields: Record<string, string>;
  setField: (label: string, value: string) => void;
  setCheck: (label: string, checked: boolean) => void;
}

const currency = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });

function rowValue(row: Extract<Block, { type: 'keyValue' }>['rows'][number], fields: Record<string, string>) {
  if (!row.totalOf?.length) {
    const field = row.fromField ? fields[row.fromField] : undefined;
    return field === undefined || (row.fallbackWhenBlank && !field.trim()) ? row.value : field;
  }
  if (row.totalOf.every(label => fields[label] === undefined)) return row.value;
  const total = totalVnd(row.totalOf.map(label => fields[label]));
  return total === undefined ? '—' : currency.format(total);
}

export function Buttons({
  buttons,
  ctx,
}: {
  buttons: ButtonSpec[];
  ctx: BlockContext;
}) {
  const [feedback, setFeedback] = useState('');
  return (
    <div className="blocks__actions">
      {buttons.map((button, index) => (
        <Button
          key={`${button.label}-${index}`}
          variant={button.variant ?? (index === 0 ? 'primary' : 'secondary')}
          fullWidth
          disabled={actionDisabled(button, ctx.fields, ctx.checks) || (!button.goto && !button.feedback && !button.copyText)}
          onClick={async () => {
            if (button.copyText) {
              try {
                await navigator.clipboard.writeText(button.copyText);
                setFeedback(button.feedback ?? 'Đã sao chép dữ liệu mẫu.');
              } catch {
                setFeedback('Không thể sao chép tự động. Hãy chọn và sao chép giá trị hiển thị.');
              }
              return;
            }
            const sameScreen = button.goto === ctx.screen.id || button.goto === `${ctx.flowId}/${ctx.screen.id}`;
            if (button.feedback || sameScreen) {
              setFeedback(button.feedback ?? 'Màn hình mẫu đã được kiểm tra lại.');
            }
            if (button.goto && !sameScreen) {
              const fields = button.carryFields &&
                Object.fromEntries(
                  button.carryFields.filter(label => Object.hasOwn(ctx.fields, label))
                    .map(label => [label, ctx.fields[label]]),
                );
              ctx.go(button.goto, fields);
            }
          }}
        >
          {button.label}
        </Button>
      ))}
      {feedback && <p role="status" className="blocks__muted">{feedback}</p>}
    </div>
  );
}

/** Draws one non-overlay block. Overlay blocks are drawn by OverlayView. */
export function BlockView({
  block,
  ctx,
}: {
  block: Block;
  ctx: BlockContext;
}): React.ReactElement | null {
  switch (block.type) {
    case 'appBar': {
      const isPublic = ctx.screen.environment === 'WEB_PUBLIC';
      return (
        <header className="blocks__app-bar">
          {block.back && !isPublic && ctx.canGoBack && (
            <Button variant="ghost" size="sm" aria-label="Quay lại màn trước" onClick={ctx.goBack}>
              <ChevronLeft size={20} aria-hidden="true" />
            </Button>
          )}
          <h2 className="blocks__app-bar-title">{block.title}</h2>
          {!isPublic &&
            block.actions?.map(action => (
              <Button
                key={action.label}
                variant="ghost"
                size="sm"
                aria-label={action.label}
                title={action.label}
                onClick={() => 'goto' in action ? ctx.go(action.goto) : ctx.focusField(action.focusField)}
              >
                {renderIcon(action.icon, 18)}
              </Button>
            ))}
        </header>
      );
    }
    case 'hero': {
      const main = (
        <>
          {block.cover && <div className="blocks__hero-cover" />}
          <div className="blocks__hero-body">
            {block.logo && (
              <Avatar name={block.title} shape="rounded" size="lg" />
            )}
            <div className="blocks__hero-text">
              <h3 className="blocks__hero-title">
                {block.title}
                {block.verified && (
                  <span className="blocks__tick" title="Cơ sở đã xác minh">
                    ✔
                  </span>
                )}
              </h3>
              {block.planTag &&
                (block.planGoto ? (
                  <button
                    type="button"
                    className="blocks__plan-tag"
                    onClick={(e) => {
                      e.stopPropagation();
                      ctx.go(block.planGoto as string);
                    }}
                  >
                    <Badge variant="neutral">{block.planTag}</Badge>
                  </button>
                ) : (
                  <Badge variant="neutral">{block.planTag}</Badge>
                ))}
              {block.lines?.map((line) => (
                <p key={line} className="blocks__muted">
                  {line}
                </p>
              ))}
              {block.status && (
                <Badge
                  variant={badgeVariant(block.statusTone ?? 'success')}
                  withDot
                >
                  {block.status}
                </Badge>
              )}
            </div>
          </div>
        </>
      );
      return (
        <div className="blocks__hero">
          <div className="blocks__hero-main">
            {block.goto && (
              <button
                type="button"
                className="blocks__hero-main-link"
                aria-label={`Mở chi tiết ${block.title}`}
                onClick={() => ctx.go(block.goto!)}
              />
            )}
            {main}
          </div>
          {block.action && (
            <div className="blocks__hero-action">
              <Button
                size="sm"
                variant="secondary"
                leftIcon={renderIcon('git-branch', 14)}
                onClick={() => ctx.go(block.action!.goto)}
              >
                {block.action.label}
              </Button>
            </div>
          )}
        </div>
      );
    }
    case 'profile': {
      const content = (
        <>
          <Avatar name={block.name} size="lg" />
          <span className="blocks__profile-text">
            <strong>
              {block.name}
              {block.verified && (
                <span className="blocks__tick" title="Đã xác minh danh tính">
                  ✔
                </span>
              )}
            </strong>
            {block.subtitle && (
              <span className="blocks__muted">{block.subtitle}</span>
            )}
          </span>
          {block.goto && (
            <ChevronRight size={18} className="blocks__profile-chevron" />
          )}
        </>
      );
      return block.goto ? (
        <button
          type="button"
          className="blocks__profile blocks__profile--tap"
          onClick={() => ctx.go(block.goto as string)}
        >
          {content}
        </button>
      ) : (
        <div className="blocks__profile">{content}</div>
      );
    }
    case 'image':
      return <img className="blocks__image" src={new URL(block.src, new URL(import.meta.env.BASE_URL, window.location.origin)).href} alt={block.alt} />;
    case 'heading':
      return <h3 className="blocks__heading">{block.text}</h3>;
    case 'text':
      return (
        <p className={block.muted ? 'blocks__muted' : 'blocks__text'}>
          {block.text}
        </p>
      );
    case 'keyValue':
      return (
        <Card>
          <CardBody className="blocks__kv">
            {block.rows.map((row) => (
              <div key={row.label} className="blocks__kv-row">
                <span className="blocks__muted">{row.label}</span>
                <span className="blocks__kv-value">{rowValue(row, ctx.fields)}</span>
              </div>
            ))}
          </CardBody>
        </Card>
      );
    case 'roomCard':
      return <RoomScheduleCard card={block} onNavigate={ctx.go} />;
    case 'listGroup':
      return (
        <ListGroup label={block.label}>
          {block.rows.map((row, index) => {
            return (
              <ListRow
                key={`${row.title}-${index}`}
                icon={row.icon ? renderIcon(row.icon, 18) : undefined}
                title={row.title}
                description={row.description}
                trailing={
                  row.badge ? (
                    <Badge variant="neutral">{row.badge}</Badge>
                  ) : undefined
                }
                showChevron={row.chevron ?? Boolean(row.goto)}
                disabled={row.disabled}
                danger={row.tone === 'danger'}
                onClick={
                  row.goto ? () => ctx.go(row.goto as string) : undefined
                }
              />
            );
          })}
        </ListGroup>
      );
    case 'field':
      return <FieldView block={block} ctx={ctx} />;
    case 'tabs':
      return (
        <Tabs
          fullWidth
          value={String(block.active)}
          onChange={(index) => {
            const target = block.targets?.[Number(index)];
            if (target) ctx.go(target);
          }}
          items={block.items.map((label, index) => ({
            value: String(index),
            label,
            disabled: index !== block.active && !block.targets?.[index],
          }))}
        />
      );
    case 'stepper':
      return (
        <Stepper
          current={block.current}
          steps={block.steps.map((label) => ({ label }))}
        />
      );
    case 'progress':
      return <Progress label={block.label} value={block.value} showValue />;
    case 'cardList': {
      const normalize = (text: string) => text.toLocaleLowerCase('vi').normalize('NFD')
        .replace(/\p{M}/gu, '').replaceAll('đ', 'd');
      const query = block.filterField ? normalize(ctx.fields[block.filterField]?.trim() ?? '') : '';
      const items = query ? block.items.filter(item =>
        normalize([item.title, item.subtitle, item.badge].join(' ')).includes(query),
      ) : block.items;
      if (query && !items.length) return <p className="blocks__muted">Không tìm thấy mục phù hợp.</p>;
      return (
        <div className="blocks__cards">
          {items.map((item, index) => {
            const body = (
              <>
                {item.icon && renderIcon(item.icon, 18)}
                <span className="blocks__card-text">
                  <strong>{item.title}</strong>
                  {item.subtitle && (
                    <span className="blocks__muted">{item.subtitle}</span>
                  )}
                </span>
                {item.badge && (
                  <Badge variant={badgeVariant(item.tone)}>{item.badge}</Badge>
                )}
              </>
            );
            return item.goto ? (
              <button
                key={`${item.title}-${index}`}
                type="button"
                className="blocks__card blocks__card--tap"
                onClick={() => ctx.go(item.goto as string)}
              >
                {body}
              </button>
            ) : (
              <div key={`${item.title}-${index}`} className="blocks__card">
                {body}
              </div>
            );
          })}
        </div>
      );
    }
    case 'table':
      return (
        <Table
          dense
          rowKey={(row) => row.join('|')}
          columns={block.columns.map((header, index) => ({
            key: String(index),
            header,
            render: (row: string[]) => row[index],
          }))}
          rows={block.rows}
        />
      );
    case 'alert':
      return (
        <Alert
          variant={block.variant}
          title={block.title}
          action={
            block.actionLabel && block.goto ? (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => block.goto && ctx.go(block.goto)}
              >
                {block.actionLabel}
              </Button>
            ) : undefined
          }
        >
          {block.text}
        </Alert>
      );
    case 'empty': {
      return (
        <EmptyState
          icon={block.icon ? renderIcon(block.icon, 28) : undefined}
          title={block.title}
          description={block.text}
          action={
            block.actionLabel && block.goto ? (
              <Button
                size="sm"
                onClick={() => block.goto && ctx.go(block.goto)}
              >
                {block.actionLabel}
              </Button>
            ) : undefined
          }
        />
      );
    }
    case 'skeleton':
      return (
        <div className="blocks__skeleton">
          <Skeleton variant="rect" height={96} />
          <Skeleton variant="text" lines={block.lines ?? 3} />
        </div>
      );
    case 'actions':
      return <Buttons buttons={block.buttons} ctx={ctx} />;
    default:
      return null;
  }
}

function badgeVariant(
  tone?: string,
): 'neutral' | 'info' | 'success' | 'warning' | 'danger' {
  return tone === 'info' ||
    tone === 'success' ||
    tone === 'warning' ||
    tone === 'danger'
    ? tone
    : 'neutral';
}

function FieldView({ block, ctx }: { block: Extract<Block, { type: 'field' }>; ctx: BlockContext }) {
  const checked = ctx.checks[block.label] ?? Boolean(block.checked);
  const setChecked = (value: boolean) => ctx.setCheck(block.label, value);
  const value = ctx.fields[block.label] ?? '';
  const setValue = (next: string) => ctx.setField(block.label, next);

  switch (block.kind) {
    case 'textarea':
      return (
        <Textarea
          label={block.label}
          value={value}
          disabled={block.disabled}
          onChange={(event) => setValue(event.target.value)}
          placeholder={block.placeholder}
          helperText={block.helper}
          error={block.error}
        />
      );
    case 'select':
      return (
        <Select
          label={block.label}
          value={value}
          disabled={block.disabled}
          onChange={(event) => setValue(event.target.value)}
          helperText={block.helper}
          error={block.error}
          options={(block.options ?? [block.value ?? '']).map((option) => ({
            value: option,
            label: option,
            disabled: block.disabledOptions?.includes(option),
          }))}
        />
      );
    case 'switch':
      return (
        <Switch
          checked={checked}
          onChange={setChecked}
          label={block.label}
          disabled={block.disabled}
          description={block.helper}
        />
      );
    case 'checkbox':
      return (
        <Checkbox
          checked={checked}
          onChange={setChecked}
          label={block.label}
          disabled={block.disabled}
          description={block.helper}
        />
      );
    case 'radio':
      return (
        <div>
          <p className="blocks__field-label">{block.label}</p>
          <RadioGroup
            name={block.label}
            value={value}
            onChange={setValue}
            options={(block.options ?? []).map((option) => ({
              value: option,
              label: option,
              disabled: block.disabled || block.disabledOptions?.includes(option),
            }))}
          />
        </div>
      );
    default:
      return (
        <Input
          type={block.inputType}
          data-preview-field={block.label}
          label={block.label}
          value={value}
          disabled={block.disabled}
          onChange={(event) => setValue(event.target.value)}
          placeholder={block.placeholder}
          helperText={block.helper}
          error={block.error}
        />
      );
  }
}
