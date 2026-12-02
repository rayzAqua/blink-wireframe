import React, { useEffect, useRef, useState } from 'react';
import { BottomSheet, Toast } from '../../../shared/ui';
import type { Block } from '../../../domain/types';
import { BlockView, Buttons } from './BlockView';
import type { BlockContext } from './BlockView';

const focusableSelector = 'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href]';

/** Draws a sheet, modal or toast inside the device frame. */
export function OverlayView({
  block,
  ctx,
}: {
  block: Block;
  ctx: BlockContext;
}): React.ReactElement | null {
  const scope = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const isDialog = block.type === 'bottomSheet' || block.type === 'modal';
  const dismiss = () => setVisible(false);

  useEffect(() => {
    if (!visible || !isDialog) return;
    const dialog = scope.current?.querySelector<HTMLElement>('[role="dialog"]');
    if (!dialog) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusable = () => Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector));
    (focusable()[0] ?? dialog).focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && block.type === 'modal') {
        event.preventDefault();
        setVisible(false);
      }
      if (event.key !== 'Tab') return;
      const controls = focusable();
      const boundary = event.shiftKey ? controls.at(-1) : controls[0];
      const last = event.shiftKey ? controls[0] : controls.at(-1);
      if (document.activeElement === last || !dialog.contains(document.activeElement)) {
        event.preventDefault();
        (boundary ?? dialog).focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (previous?.isConnected) previous.focus();
    };
  }, [block.type, isDialog, visible]);

  if (!visible) return null;

  switch (block.type) {
    case 'bottomSheet':
      return (
        <div ref={scope}>
          <BottomSheet isOpen inline onClose={dismiss} title={block.title}>
            {block.blocks.map((inner, index) => (
              <BlockView key={index} block={inner} ctx={ctx} />
            ))}
          </BottomSheet>
        </div>
      );
    case 'modal':
      return (
        <div className="blocks__modal-backdrop" ref={scope}>
          <div className="blocks__modal" role="dialog" aria-modal="true" aria-label={block.title} tabIndex={-1}>
            <h3 className="blocks__heading">{block.title}</h3>
            {block.blocks.map((inner, index) => (
              <BlockView key={index} block={inner} ctx={ctx} />
            ))}
            {block.buttons && <Buttons buttons={block.buttons} ctx={ctx} />}
          </div>
        </div>
      );
    case 'toast':
      return <Toast isOpen inline duration={0} message={block.text} onClose={dismiss} />;
    default:
      return null;
  }
}
