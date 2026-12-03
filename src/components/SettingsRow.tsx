import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, LucideIcon } from 'lucide-react';

interface SettingsRowProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  /** A page to open (shows a chevron); otherwise the row is a button. */
  to?: string;
  /** A link out of the app, such as `mailto:`. */
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
  /** Extra accessible name, when the visible title is not enough. */
  ariaLabel?: string;
}

/** One line of the settings list: icon, name, a short line on what it does. */
const SettingsRow: React.FC<SettingsRowProps> = ({
  icon: Icon, title, description, to, href, onClick, disabled, danger, ariaLabel,
}) => {
  const content = (
    <>
      <span
        className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center ${
          danger ? 'bg-red-50 text-red-700' : 'bg-accent/10 text-accent'
        }`}
      >
        <Icon className="w-5 h-5" aria-hidden="true" />
      </span>
      <span className="flex-1 min-w-0">
        <span className={`block font-semibold leading-snug ${danger ? 'text-red-700' : 'text-text'}`}>{title}</span>
        {description && <span className="block text-sm text-soft mt-0.5">{description}</span>}
      </span>
      {to && <ChevronRight className="shrink-0 w-5 h-5 text-soft" aria-hidden="true" />}
    </>
  );
  const className =
    'w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-surface/40 disabled:opacity-50 disabled:hover:bg-transparent cursor-pointer disabled:cursor-default';

  if (href) {
    return <a href={href} aria-label={ariaLabel} className={className}>{content}</a>;
  }
  if (to) {
    return <Link to={to} aria-label={ariaLabel} className={className}>{content}</Link>;
  }
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={ariaLabel} className={className}>
      {content}
    </button>
  );
};

/** A titled group of rows on one white card. */
export const SettingsGroup: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="flex flex-col gap-2">
    <h2 className="text-sm font-semibold text-soft px-1">{title}</h2>
    <ul className="bg-white rounded-2xl shadow-sm overflow-hidden divide-y divide-surface">{children}</ul>
  </section>
);

export default SettingsRow;
