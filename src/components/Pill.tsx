import clsx from 'clsx';

interface PillProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Pill({ label, selected, onClick, className }: PillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={clsx(
        selected ? 'pill-selected' : 'pill',
        className,
      )}
    >
      {label}
    </button>
  );
}
