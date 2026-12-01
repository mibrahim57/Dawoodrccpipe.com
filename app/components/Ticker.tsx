const items = [
  "Since 1967",
  "ASTM C-76 Class II, III & IV",
  '12" to 48" RCC Pipes',
  "Rocla & Spun Pipes",
  "Delivery Across Pakistan"
];

function Set({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li
          key={t}
          className="flex items-center whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.18em] text-gold-text after:mx-6 after:h-1.5 after:w-1.5 after:rounded-full after:bg-gold after:content-[''] sm:text-[13px]"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Ticker() {
  return (
    <div className="overflow-hidden border-y border-line bg-gold-tint py-3.5" aria-label="Highlights">
      <div className="ticker-track flex w-max">
        <Set />
        <Set hidden />
      </div>
    </div>
  );
}
