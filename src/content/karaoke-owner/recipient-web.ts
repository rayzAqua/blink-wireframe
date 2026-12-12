import type { Block, Screen } from '../../domain/types.ts';

/** Share the documented recipient journey between Flutter and React PWA. */
export function recipientWebScreens(screens: Screen[], recipientIds: string[]): Screen[] {
  const webIds = new Map(recipientIds.map(id => [id, `${id}-WEB`]));
  const target = (id: string) => webIds.get(id) ?? id;
  const withTarget = <T extends { goto?: string }>(item: T): T =>
    item.goto ? { ...item, goto: target(item.goto) } : item;
  const updateReferences = (value: string) =>
    value.replace(/\b(?:REC|INB|ONB)-\d+\b/g, target);

  function layout(block: Block): Block {
    switch (block.type) {
      case 'actions':
        return { ...block, buttons: block.buttons.map(withTarget) };
      case 'listGroup':
        return { ...block, rows: block.rows.map(withTarget) };
      case 'cardList':
        return { ...block, items: block.items.map(withTarget) };
      case 'alert':
      case 'empty':
        return withTarget(block);
      default:
        return block;
    }
  }

  return screens.filter(screen => webIds.has(screen.id)).map(screen => ({
    ...screen,
    id: target(screen.id),
    environment: 'REACT_PWA',
    entryPoint: updateReferences(screen.entryPoint),
    primaryAction: updateReferences(screen.primaryAction),
    secondaryActions: screen.secondaryActions?.map(updateReferences),
    nextScreen: screen.nextScreen && updateReferences(screen.nextScreen),
    layout: screen.layout?.map(layout),
  }));
}
