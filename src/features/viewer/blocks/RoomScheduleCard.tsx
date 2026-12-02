import { useId, useRef, useState } from 'react';
import { CalendarDays, X } from 'lucide-react';
import type { Block } from '../../../domain/types';
import { Button, ListRow } from '../../../shared/ui';

interface RoomScheduleCardProps {
  card: Extract<Block, { type: 'roomCard' }>;
  onNavigate: (target: string) => void;
}

export function RoomScheduleCard({ card, onNavigate }: RoomScheduleCardProps) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <article
      className={`blocks__room-card${open ? ' blocks__room-card--open' : ''}`}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          event.preventDefault();
          close();
        }
      }}
    >
      <ListRow
        title={card.title}
        description={card.description}
        onClick={card.goto ? () => onNavigate(card.goto!) : undefined}
      />
      <button
        ref={trigger}
        className="blocks__room-schedule-count"
        type="button"
        aria-label={`Xem lịch ${card.title}, ${card.schedule.length} lượt`}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(current => !current)}
      >
        <CalendarDays aria-hidden="true" size={16} />
        {card.schedule.length}
      </button>
      {open && (
        <section id={id} className="blocks__room-schedule" aria-labelledby={`${id}-title`}>
          <header className="blocks__room-schedule-header">
            <h3 id={`${id}-title`}>Lịch đơn {card.title}</h3>
            <Button type="button" variant="ghost" size="sm" aria-label="Đóng lịch phòng" onClick={close}>
              <X aria-hidden="true" size={18} />
            </Button>
          </header>
          {card.schedule.length === 0 && <p className="blocks__room-schedule-empty">Không có đơn còn giữ chỗ</p>}
          {card.schedule.map(entry => (
            <ListRow
              key={entry.title}
              title={entry.title}
              description={entry.description}
              disabled={entry.disabled}
              onClick={entry.goto ? () => onNavigate(entry.goto!) : undefined}
            />
          ))}
        </section>
      )}
    </article>
  );
}
