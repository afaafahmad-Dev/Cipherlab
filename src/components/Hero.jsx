import { Link } from "react-router-dom";
import ImageSlot from "./ImageSlot.jsx";
import Sticker from "./Sticker.jsx";
import ciphers from "../data/ciphers.js";
import useGoToSection from "../lib/useGoToSection.js";

// Concentric rings in the top-right corner.
// Each ring is a broken circle, so the slow rotation can actually be seen.
function Rings() {
  const rings = Array.from({ length: 9 }, (_, i) => 60 + i * 26); // radii
  return (
    <svg
      viewBox="0 0 560 560"
      className="pointer-events-none absolute -right-48 -top-48 h-[560px] w-[560px] opacity-60 sm:-right-40 sm:-top-40"
      aria-hidden="true"
    >
      {rings.map((r, i) => {
        const length = 2 * Math.PI * r;
        return (
          <g
            key={r}
            className={`ring-group ${i % 2 === 0 ? "animate-spin-slow" : "animate-spin-slow-reverse"}`}
          >
            <circle
              cx="280"
              cy="280"
              r={r}
              fill="none"
              stroke="#12A594"
              strokeWidth="3"
              strokeDasharray={`${length * 0.8} ${length * 0.2}`}
            />
          </g>
        );
      })}
    </svg>
  );
}

export default function Hero() {
  const goToSection = useGoToSection();

  return (
    <section className="px-4 pt-6 md:px-8" aria-labelledby="hero-title">
      <div className="relative mx-auto max-w-[1240px] scope-light overflow-hidden rounded-[32px] bg-deep dark:ring-1 dark:ring-white/10 px-5 pb-12 pt-12 text-center sm:px-10 sm:pt-14">
        <Rings />

        {/* The giant word */}
        <h1
          id="hero-title"
          className="relative font-display uppercase leading-[0.9] text-white text-[clamp(3.5rem,14.5vw,13.5rem)]"
        >
          Cipher
        </h1>

        {/* Rod image, overlapping the bottom of the word. Stickers sit around it. */}
        <div className="relative z-10 mx-auto mt-4 flex max-w-[920px] flex-col items-center gap-3 lg:-mt-20">
          <Sticker rotate={-6} delay={300} className="lg:absolute lg:left-0 lg:top-[40%] lg:z-20">
            → Watch every letter move
          </Sticker>

          <div className="animate-float">
            <ImageSlot
              src="log.png"
              alt="A rod with a strip of paper wrapped around it, the idea behind the Scytale cipher"
              label="log.png"
              variant="hero"
              className="mx-auto aspect-[560/260] w-[min(560px,88vw)]"
            />
          </div>

          <Sticker rotate={5} delay={500} className="lg:absolute lg:right-0 lg:top-[60%] lg:z-20">
            ✓ Runs in your browser
          </Sticker>
        </div>

        <h2 className="relative mx-auto mt-8 max-w-3xl text-balance text-2xl font-bold uppercase leading-tight text-white sm:text-3xl">
          See how every classical cipher works. Step-by-step.
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-pretty text-base text-white/80 sm:text-lg">
          An educational visualizer for classical ciphers. Encrypt, decrypt and follow every step as it happens.
        </p>

        <div className="relative mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            to={`/cipher/${ciphers[0].id}`}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-seafoam px-7 text-base font-semibold text-deep transition hover:bg-surface active:translate-y-px"
          >
            Launch Visualizer
          </Link>
          <button
            type="button"
            onClick={() => goToSection("ciphers")}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/70 px-7 text-base font-semibold text-white transition hover:bg-surface/10 active:translate-y-px"
          >
            Explore Ciphers
          </button>
        </div>

        <p className="relative mt-5 text-sm text-white/65">Free · Runs entirely in your browser</p>
      </div>
    </section>
  );
}
