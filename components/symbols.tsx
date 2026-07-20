type SymbolProps = { className?: string };

export function FragmentaronMark({ className }: SymbolProps) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <circle cx="40" cy="40" r="28" stroke="currentColor" strokeWidth="1" opacity=".45" />
      <circle cx="40" cy="40" r="16" stroke="currentColor" strokeWidth="1" />
      <path d="M40 3v21M40 56v21M3 40h21M56 40h21M14 14l15 15M51 51l15 15M66 14 51 29M29 51 14 66" stroke="currentColor" strokeWidth="1" />
      <path d="m40 28 9 12-9 12-9-12 9-12Z" fill="currentColor" opacity=".95" />
      <circle cx="40" cy="40" r="3" fill="var(--background)" />
    </svg>
  );
}

export function OrbitGlyph({ className }: SymbolProps) {
  return (
    <svg className={className} viewBox="0 0 300 300" fill="none" aria-hidden="true">
      <circle cx="150" cy="150" r="112" stroke="currentColor" strokeWidth=".65" opacity=".32" />
      <ellipse cx="150" cy="150" rx="132" ry="48" stroke="currentColor" strokeWidth=".65" opacity=".5" transform="rotate(24 150 150)" />
      <ellipse cx="150" cy="150" rx="132" ry="48" stroke="currentColor" strokeWidth=".65" opacity=".5" transform="rotate(114 150 150)" />
      <path d="M150 19v262M19 150h262" stroke="currentColor" strokeWidth=".5" strokeDasharray="2 8" opacity=".35" />
      <circle cx="150" cy="150" r="6" fill="currentColor" />
      <circle cx="260" cy="87" r="3" fill="currentColor" />
    </svg>
  );
}

export function ShardField() {
  return (
    <div className="shard-field" aria-hidden="true">
      {Array.from({ length: 24 }, (_, index) => <i key={index} style={{ "--i": index } as React.CSSProperties} />)}
    </div>
  );
}
