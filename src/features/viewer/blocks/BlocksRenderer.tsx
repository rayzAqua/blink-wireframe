import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { Block, Flow, Screen } from '../../../domain/types';
import { useSelection } from '../../workspace';
import { BlockView } from './BlockView';
import { OverlayView } from './OverlayView';
import './blocks.css';

function initialControls(blocks: Block[]) {
  const fields: Record<string, string> = {};
  const checks: Record<string, boolean> = {};
  const collect = (items: Block[]) => {
    for (const block of items) {
      if (block.type === 'field') {
        fields[block.label] = block.kind === 'select' && block.options?.length &&
          (!block.value || !block.options.includes(block.value))
          ? block.options.find(option => !block.disabledOptions?.includes(option)) ?? ''
          : block.value ?? '';
        checks[block.label] = Boolean(block.checked);
      } else if (block.type === 'bottomSheet' || block.type === 'modal') {
        collect(block.blocks);
      }
    }
  };
  collect(blocks);
  return { fields, checks };
}

const isOverlay = (block: Block) =>
  block.type === 'bottomSheet' ||
  block.type === 'modal' ||
  block.type === 'toast';

export interface BlocksRendererProps {
  blocks: Block[];
  flow: Flow;
  screen: Screen;
}

/** Draws a screen layout. Overlays stay inside the device frame, above the scrolling content. */
export const BlocksRenderer: React.FC<BlocksRendererProps> = ({
  blocks,
  flow,
  screen,
}) => {
  const { selectFlow, selectScreen, canGoBack, goBack, previewFields } = useSelection();

  const go = useCallback((target: string, fields?: Record<string, string>) => {
    const slash = target.indexOf('/');
    if (slash === -1) selectScreen(target, fields);
    else selectFlow(target.slice(0, slash), target.slice(slash + 1), fields);
  }, [selectFlow, selectScreen]);
  useEffect(() => {
    if (!screen.previewTimeout) return;
    const { afterMs, goto } = screen.previewTimeout;
    const timer = window.setTimeout(() => go(goto), afterMs);
    return () => window.clearTimeout(timer);
  }, [go, screen.previewTimeout]);
  const [controls, setControls] = useState(() => {
    const initial = initialControls(blocks);
    return { ...initial, fields: { ...initial.fields, ...previewFields } };
  });
  const frame = useRef<HTMLDivElement>(null);
  const ctx = {
    screen, flowId: flow.id, go, canGoBack, goBack, ...controls,
    focusField: (label: string) => {
      const inputs = frame.current?.querySelectorAll<HTMLInputElement>('input[data-preview-field]');
      Array.from(inputs ?? []).find(input => input.dataset.previewField === label)?.focus();
    },
    setCheck: (label: string, checked: boolean) =>
      setControls(previous => ({ ...previous, checks: { ...previous.checks, [label]: checked } })),
    setField: (label: string, value: string) =>
      setControls(previous => ({ ...previous, fields: { ...previous.fields, [label]: value } })),
  };

  return (
    <div className="blocks" ref={frame}>
      <div className="blocks__scroll">
        {blocks
          .filter((b) => !isOverlay(b))
          .map((block, index) => (
            <BlockView key={index} block={block} ctx={ctx} />
          ))}
      </div>
      <div className="blocks__overlays">
        {blocks.filter(isOverlay).map((block, index) => (
          <OverlayView key={index} block={block} ctx={ctx} />
        ))}
      </div>
    </div>
  );
};
