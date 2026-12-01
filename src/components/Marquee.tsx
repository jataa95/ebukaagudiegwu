const words = ["Threshold", "Doorway", "Ordinary moments", "Colour", "Mirror", "Laundry day", "Light", "Home", "What’s next"];

/** A lime ticker band in mono capitals, separated by little painted tiles. */
export function Marquee() {
  const row = (
    <span className="ticker__row">
      {words.map((w, i) => (
        <span key={w} className="ticker__word">
          {w}
          <i className={`ticker__tile ticker__tile--${i % 3}`} />
        </span>
      ))}
    </span>
  );
  return (
    <div className="ticker" aria-hidden>
      <div className="ticker__track">
        {row}
        {row}
      </div>
    </div>
  );
}
