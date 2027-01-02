import { useRef, useState } from 'react';
import { useClickOutside } from '../../hooks/useClickOutside';
import './Dropdown.css';

interface DropdownOption<T extends string | number> {
  value: T;
  label: string;
}

interface DropdownProps<T extends string | number> {
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
  ariaLabel: string;
}

interface DropdownListProps<T extends string | number> {
  options: DropdownOption<T>[];
  value: T;
  onSelect: (value: T) => void;
  ariaLabel: string;
}

function DropdownArrow({ open }: { open: boolean }) {
  return (
    <span className={`dropdown__arrow ${open ? 'is-open' : ''}`} aria-hidden="true">
      <svg width="12" height="8" viewBox="0 0 12 8">
        <path
          d="M1 1l5 5 5-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function DropdownList<T extends string | number>({
  options,
  value,
  onSelect,
  ariaLabel,
}: DropdownListProps<T>) {
  return (
    <ul className="dropdown__list" aria-label={ariaLabel}>
      {options.map((o) => (
        <li key={String(o.value)}>
          <button
            type="button"
            className={`dropdown__item ${o.value === value ? 'is-selected' : ''}`}
            aria-pressed={o.value === value}
            onClick={() => onSelect(o.value)}
          >
            {o.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function Dropdown<T extends string | number>({
  value,
  options,
  onChange,
  ariaLabel,
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  useClickOutside(rootRef, () => setOpen(false));

  const current = options.find((o) => o.value === value);

  return (
    <div className="dropdown" ref={rootRef}>
      <button
        type="button"
        className="dropdown__trigger"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{current?.label}</span>
        <DropdownArrow open={open} />
      </button>

      {open && (
        <DropdownList
          options={options}
          value={value}
          ariaLabel={ariaLabel}
          onSelect={(next) => {
            onChange(next);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}
