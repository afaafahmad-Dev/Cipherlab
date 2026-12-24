import { useState } from "react";

// Shows a picture from public/images/. If the file is missing,
// it shows a clean placeholder instead, so the page never looks broken.
// When the real image is added later, no code change is needed.

function HeroPlaceholder() {
  // A simple flat drawing of a rod with a paper strip wrapped around it
  const letters = ["H", "E", "L", "L", "O"];
  return (
    <svg viewBox="0 0 560 260" className="h-full w-full" role="img" aria-label="Cipher rod placeholder">
      <ellipse cx="290" cy="236" rx="210" ry="12" fill="#000" opacity="0.18" />
      <g transform="rotate(-8 280 135)">
        <ellipse cx="100" cy="135" rx="28" ry="65" fill="#0E8577" />
        <rect x="100" y="70" width="340" height="130" fill="#12A594" />
        <ellipse cx="440" cy="135" rx="28" ry="65" fill="#8FE3D3" />
        {letters.map((letter, i) => {
          const x = 140 + i * 56;
          return (
            <g key={i}>
              <polygon
                points={`${x},62 ${x + 44},62 ${x + 54},208 ${x + 10},208`}
                fill="#E9F7F1"
              />
              <text
                x={x + 27}
                y="148"
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
                fontSize="34"
                fill="#0B2530"
              >
                {letter}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function CardPlaceholder({ label }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex h-3/5 w-3/5 items-center justify-center rounded-3xl border-2 border-dashed border-sea/50 bg-surface/60">
        <span className="font-mono text-xs font-medium text-seaDark">{label}</span>
      </div>
    </div>
  );
}

export default function ImageSlot({ src, alt, label, variant = "card", className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={className}>
        {variant === "hero" ? <HeroPlaceholder /> : <CardPlaceholder label={label} />}
      </div>
    );
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}images/${src}`}
      alt={alt}
      onError={() => setFailed(true)}
      className={`${className} object-contain`}
      draggable="false"
    />
  );
}
