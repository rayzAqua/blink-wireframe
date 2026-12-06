import { useRef, useState, type CSSProperties } from 'react';
import { Crown, Gem, Infinity as InfinityIcon, Orbit, Wifi, X } from 'lucide-react';
import { fill, membershipPalettes, type MembershipPalette } from './membership-palettes';
import './membership-showcase.css';

const formatCredit = new Intl.NumberFormat('vi-VN');
const activeCard = 'Tinh Anh';

function cardStyle(card: MembershipPalette) {
  return {
    '--membership-surface': fill(card.surface),
    '--membership-text': card.text,
    '--membership-secondary': card.secondary,
    '--membership-icon': card.icon ?? card.secondary,
    '--membership-title': fill(card.title ?? [card.text]),
    '--membership-holder': fill(card.holder ?? [card.text]),
    '--membership-unit': card.unit ?? card.secondary,
    '--membership-border': card.border,
    '--membership-glow': fill(card.glow),
    '--membership-decoration': card.decoration ?? 'transparent',
    '--membership-active': card.active,
    '--membership-halo': card.halo,
    '--membership-accent': card.accent,
    '--membership-accent-glow': card.accentGlow,
    '--membership-accent-light': card.accentLight,
    '--membership-amount-shadow': card.amountShadow ?? 'transparent',
    '--membership-mark-text': card.marker?.color ?? card.icon ?? card.text,
    '--membership-mark-bg': card.marker?.background ?? 'transparent',
    '--membership-mark-border': card.marker?.border ?? 'transparent',
  } as CSSProperties;
}

function MembershipCard({ card, onOpen }: { card: MembershipPalette; onOpen: () => void }) {
  const Icon = card.mark === 'V.I.P' ? Crown : card.mark === 'Vô cực' ? Orbit : Wifi;
  const Mark = card.mark === 'Kim cương' ? Gem : card.mark === 'Vô cực' ? InfinityIcon : null;
  return (
    <button className="membership-card" type="button" onClick={onOpen}
      data-active={card.name === activeCard} data-variant={card.mark} aria-haspopup="dialog"
      aria-label={`Xem bảng màu thẻ ${card.name}${card.name === activeCard ? ', đang dùng' : ''}`}>
      <span className="membership-card__header">
        <span>
          <span className="membership-card__name">{card.name}</span>
          <span className="membership-card__subtitle">{card.subtitle}</span>
        </span>
        <Icon size={20} aria-hidden="true" className={Icon === Wifi ? 'membership-card__wifi' : undefined} />
      </span>
      <span className="membership-card__credit">
        <span>{card.mark === 'Vô cực' ? 'Đặc quyền sử dụng' : 'Hạn mức sử dụng'}</span>
        <strong>{formatCredit.format(card.credit)}</strong>
        <span>Blink credit</span>
      </span>
      <span className="membership-card__footer">
        <span className="membership-card__holder">NGUYỄN MINH AN</span>
        <span className="membership-card__mark" data-chip={card.mark === 'Chip'} aria-hidden="true">
          {Mark ? <Mark size={22} /> : card.mark === 'Chip' ? '▦' : card.mark}
        </span>
      </span>
    </button>
  );
}

function PaletteDetails({ card }: { card: MembershipPalette }) {
  const colors: [string, string[]][] = [
    ['Mặt thẻ', card.surface],
    ['Tiêu đề', card.title ?? [card.text]],
    ['Phụ đề và nhãn hạn mức', [card.secondary]],
    ['Biểu tượng phía trên', [card.icon ?? card.secondary]],
    ['Số hạn mức', [card.text]],
    ['Đơn vị Blink credit', [card.unit ?? card.secondary]],
    ['Tên chủ thẻ', card.holder ?? [card.text]],
    ['Dấu góc dưới', [card.marker?.color ?? card.icon ?? card.text]],
    ['Viền mặt thẻ', [card.border]],
    ['Quầng ngoài', card.glow],
    ['Viền đang dùng', [card.active]],
    ['Quầng viền đang dùng', [card.halo]],
    ['Điểm lóe viền đang dùng', ['#FFFFFFEB']],
    ['Bóng mặt thẻ', ['#00000047']],
    ['Popup · đường nhấn', [card.accent]],
    ['Popup · quầng nhấn', [card.accentGlow]],
    ['Popup · tiêu đề', [card.accentLight]],
    ['Popup · nền', ['#111827']],
    ['Popup · chữ nội dung', ['#F8FAFC']],
    ['Popup · mã màu và chú thích', ['#E2E8F0', '#CBD5E1']],
    ['Popup · lớp phủ phía sau', ['#0F172ACC']],
  ];
  if (card.decoration) colors.splice(10, 0, ['Ánh trang trí', [card.decoration]]);
  if (card.marker?.background) colors.splice(8, 0, ['Nền dấu góc dưới', [card.marker.background]]);
  if (card.marker?.border) colors.splice(9, 0, ['Viền dấu góc dưới', [card.marker.border]]);
  if (card.mark === 'VISA') colors.push(['Lớp phủ giúp chữ dễ đọc', ['#00000026']]);
  if (card.mark === 'Mastercard') colors.push(['Nền sáng nhóm hạn mức', ['#FFFFFF66']]);
  if (card.mark === 'V.I.P') colors.push(['Nền sáng thông tin chủ thẻ', ['#FEF08ACC']]);
  if (card.mark === 'Vô cực') colors.push(
    ['Ánh nền thiên hà', ['#C026D366', '#4F46E566']], ['Điểm sao', ['#FFFFFF66', '#FFFFFF4D']],
  );
  if (card.amountShadow) colors.push(['Bóng số hạn mức', [card.amountShadow]]);
  return (
    <dl className="membership-colors">
      {colors.map(([label, values]) => (
        <div key={label} className="membership-colors__row">
          <dt>{label}</dt>
          <dd>
            <span className="membership-colors__swatch" style={{ background: fill(values) }} aria-hidden="true" />
            <code>{values.join(' → ')}</code>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function MembershipShowcase() {
  const [selected, setSelected] = useState(membershipPalettes[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  function open(card: MembershipPalette) {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelected(card);
    dialog.current?.showModal();
  }

  return (
    <section className="membership-showcase" aria-labelledby="membership-title">
      <h2 className="section-title" id="membership-title">Thẻ khách hàng</h2>
      <p className="section-desc">Chọn một thẻ để xem màu của từng thành phần. Hạn mức bên dưới là dữ liệu minh họa.</p>
      <div className="membership-grid">
        {membershipPalettes.map(card => (
          <div key={card.name} className="membership-grid__item" style={cardStyle(card)}>
            <MembershipCard card={card} onOpen={() => open(card)} />
            {card.name === activeCard && <span className="membership-grid__active">Đang dùng</span>}
          </div>
        ))}
      </div>
      <dialog ref={dialog} className="membership-dialog" style={cardStyle(selected)}
        aria-labelledby="membership-dialog-title" onClose={() => opener.current?.focus()}>
        <header className="membership-dialog__header">
          <div>
            <h3 id="membership-dialog-title">Bảng màu · {selected.name}</h3>
            <p>HEX 8 ký tự gồm màu và độ đục. Mũi tên chỉ thứ tự điểm màu.</p>
          </div>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Đóng bảng màu"><X size={20} aria-hidden="true" /></button>
        </header>
        <PaletteDetails card={selected} />
      </dialog>
    </section>
  );
}
