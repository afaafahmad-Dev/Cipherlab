import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ImageSlot from "../components/ImageSlot.jsx";
import TypeTag from "../components/TypeTag.jsx";
import ciphers from "../data/ciphers.js";
import team from "../data/team.js";
import { GITHUB_URL } from "../config.js";
import { getCipherLogic } from "../ciphers/index.js";
import useInView from "../lib/useInView.js";

// ---------------------------------------------------------------------------
// Text for this page. Change the words here, not inside the components below.
// ---------------------------------------------------------------------------

const steps = [
  {
    title: "Choose a cipher",
    text: "Pick one of the five from the sidebar.",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
  },
  {
    title: "Enter text and key",
    text: "Type a message and set the key: rows, a keyword, a route or a grille.",
    icon: <path d="M5 6h14M12 6v12M9 18h6" />,
  },
  {
    title: "Press Run",
    text: "Watch each letter move. Play, pause and change the speed.",
    icon: <path d="M8 5v14l11-7z" />,
  },
  {
    title: "Read the trace",
    text: "Every step is listed in a table, and the real code is one click away.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 10h18M9 10v10" />
      </>
    ),
  },
];

// One short description for each cipher (the names and tags come from data/ciphers.js)
const cipherInfo = {
  pigpen: "Each letter becomes the lines around its place in a grid.",
  route: "The message is written in a grid and read along a route, such as a spiral.",
  keyword: "A keyword builds a new alphabet that replaces the normal one.",
  scytale: "Text is written in rows around a rod and read off column by column.",
  grille: "A card with holes is turned four times to fill a grid.",
};

const tools = ["React", "Vite", "Tailwind CSS", "GitHub Pages"];

// Blob shapes behind the cipher pictures. Same idea as the landing page cards:
// the CSS classes .blob and .cipher-card (in index.css) morph them on hover.
const blobShapes = [
  { rest: "60% 40% 30% 70% / 60% 30% 70% 40%", hover: "40% 60% 60% 40% / 50% 60% 40% 50%" },
  { rest: "40% 60% 70% 30% / 40% 50% 60% 50%", hover: "60% 40% 40% 60% / 60% 40% 60% 40%" },
  { rest: "55% 45% 45% 55% / 65% 35% 65% 35%", hover: "45% 55% 60% 40% / 40% 60% 40% 60%" },
  { rest: "30% 70% 60% 40% / 50% 60% 40% 50%", hover: "55% 45% 35% 65% / 60% 40% 60% 40%" },
  { rest: "65% 35% 40% 60% / 45% 55% 45% 55%", hover: "35% 65% 55% 45% / 55% 45% 55% 45%" },
];
const blobColors = ["#BFEFE3", "#CDEBF7", "#D6F5E8", "#A8E6DA", "#D9EEF7"];

// ---------------------------------------------------------------------------
// Small pieces used by the sections
// ---------------------------------------------------------------------------

function SectionTitle({ id, title, subtitle }) {
  return (
    <div>
      <h2 id={id} className="text-2xl font-bold sm:text-3xl">
        {title}
      </h2>
      {subtitle && <p className="mt-1.5 text-deep/65">{subtitle}</p>}
    </div>
  );
}

// A small white label that floats near the hero pictures
function FloatingLabel({ children, rotate, delay, className }) {
  return (
    <span
      className={`absolute z-20 inline-flex animate-pop-in items-center gap-1.5 rounded-xl bg-surface px-3 py-1.5 text-sm font-semibold text-deep shadow-lg shadow-shade/10 ${className}`}
      style={{ rotate: `${rotate}deg`, animationDelay: `${delay}ms` }}
    >
      <span className="text-sea" aria-hidden="true">✓</span>
      {children}
    </span>
  );
}

// Thin arcs in the corner of the hero card
function Arcs() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] opacity-30"
      aria-hidden="true"
    >
      {[70, 105, 140, 175].map((r, i) => {
        const length = 2 * Math.PI * r;
        return (
          <g
            key={r}
            className={`ring-group ${i % 2 === 0 ? "animate-spin-slow" : "animate-spin-slow-reverse"}`}
          >
            <circle
              cx="200"
              cy="200"
              r={r}
              fill="none"
              stroke="#12A594"
              strokeWidth="2"
              strokeDasharray={`${length * 0.8} ${length * 0.2}`}
            />
          </g>
        );
      })}
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------

function Hero({ onMeetTeam }) {
  return (
    <section className="px-4 pt-6 md:px-8" aria-labelledby="about-title">
      <div className="relative mx-auto grid max-w-[1240px] gap-10 overflow-hidden rounded-[32px] bg-seafoam/40 px-6 py-10 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-6 lg:px-14 lg:py-16">
        <Arcs />

        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full bg-surface/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-deep/80">
            <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
            About the project
          </p>
          <h1
            id="about-title"
            className="mt-5 font-display text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.02]"
          >
            Ciphers, made visible.
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base text-deep/80 sm:text-lg">
            CipherLab is a university Information Security project that turns five classical ciphers into
            step-by-step animations you can try right in your browser.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to={`/cipher/${ciphers[0].id}`}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-sea px-7 text-base font-semibold text-white transition hover:bg-seaHover active:translate-y-px"
            >
              Open Playground
            </Link>
            <button
              type="button"
              onClick={onMeetTeam}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-deep/25 bg-surface px-7 text-base font-semibold transition hover:bg-foam active:translate-y-px"
            >
              Meet the team
            </button>
          </div>
        </div>

        {/* Three cipher pictures on soft blobs, floating gently */}
        <div className="relative mx-auto h-[300px] w-full max-w-[520px] sm:h-[380px]">
          <FloatingLabel rotate={-4} delay={300} className="left-0 top-0">
            Step-by-step animation
          </FloatingLabel>
          <FloatingLabel rotate={4} delay={500} className="bottom-0 right-0">
            No sign-up
          </FloatingLabel>

          <div className="absolute left-[2%] top-[14%] h-[66%] w-[64%] animate-float">
            <div className="blob absolute inset-0 bg-[#BFEFE3]" style={{ "--blob": blobShapes[3].rest, "--blob-hover": blobShapes[3].hover }} />
            <ImageSlot src="scytale_cypher.png" alt="A rod with a strip of paper wrapped around it" label="scytale" className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)]" />
          </div>
          <div className="absolute right-[2%] top-[8%] h-[40%] w-[38%] animate-float" style={{ animationDelay: "1.2s" }}>
            <div className="blob absolute inset-0 bg-[#CDEBF7]" style={{ "--blob": blobShapes[4].rest, "--blob-hover": blobShapes[4].hover }} />
            <ImageSlot src="grille_cypher.png" alt="A card with holes laid over a grid of letters" label="grille" className="absolute -inset-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)]" />
          </div>
          <div className="absolute bottom-[8%] right-[18%] h-[36%] w-[34%] animate-float" style={{ animationDelay: "2.4s" }}>
            <div className="blob absolute inset-0 bg-[#D6F5E8]" style={{ "--blob": blobShapes[2].rest, "--blob-hover": blobShapes[2].hover }} />
            <ImageSlot src="route_cypher.png" alt="A grid with a spiral route drawn through it" label="route" className="absolute -inset-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)]" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Why() {
  // A real example, worked out by the Scytale cipher code itself
  let example = "";
  try {
    example = getCipherLogic("scytale").logic.encrypt("HELLO", { rows: 2 }).output;
  } catch {
    example = "";
  }

  return (
    <section className="px-4 pt-24 md:px-8" aria-labelledby="why-title">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle id="why-title" title="Why we built it" />

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <div className="rounded-2xl bg-surface p-6 shadow-md shadow-shade/5 sm:p-8 lg:col-span-2 lg:flex lg:items-center lg:gap-8">
            <div className="space-y-4 text-[15px] leading-relaxed text-deep/85 sm:text-base">
              <p>
                Classical ciphers are easy to describe and hard to picture. A textbook says "write the message in a
                grid and read it along a spiral", but you only really understand it when you watch the letters move.
              </p>
              <p>
                CipherLab shows every letter going to its place, so you can follow the idea from the first step to the
                last. Each member of our team took one cipher to study and explain.
              </p>
            </div>

            {example && (
              <div className="mt-6 shrink-0 rounded-xl bg-foam p-4 lg:mt-0 lg:w-56">
                <p className="text-xs font-semibold uppercase tracking-wider text-deep/55">Example</p>
                <p className="mt-2 flex items-center gap-2 font-mono text-lg">
                  <span>HELLO</span>
                  <span className="text-sea" aria-hidden="true">→</span>
                  <span className="font-semibold">{example}</span>
                </p>
                <p className="mt-2 text-xs text-deep/60">Scytale cipher with 2 rows</p>
              </div>
            )}
          </div>

          {/* Two tilted note cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl border border-sea/25 bg-seafoam/70 p-6 shadow-md shadow-shade/10" style={{ rotate: "-2deg" }}>
              <p className="font-display text-5xl text-seaDark">5</p>
              <p className="mt-1 font-semibold">classical ciphers</p>
            </div>
            <div className="rounded-2xl border border-sea/25 bg-seafoam/70 p-6 shadow-md shadow-shade/10" style={{ rotate: "2deg" }}>
              <p className="text-xl font-bold leading-snug">Runs in your browser</p>
              <p className="mt-1 text-sm text-deep/75">No server, no account</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="px-4 pt-24 md:px-8" aria-labelledby="how-title">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle id="how-title" title="How it works" subtitle="Four steps from message to trace." />

        <ol className="mt-10 grid gap-8 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-4 lg:block">
              {/* Phones: dotted line going down to the next step */}
              {i < steps.length - 1 && (
                <span
                  className="absolute -bottom-8 left-[19px] top-12 border-l-2 border-dashed border-sea/50 lg:hidden"
                  aria-hidden="true"
                />
              )}
              {/* Desktop: dotted line with an arrow to the next step */}
              {i < steps.length - 1 && (
                <span
                  className="absolute left-[3.25rem] right-[-1.25rem] top-5 hidden -translate-y-1/2 items-center lg:flex"
                  aria-hidden="true"
                >
                  <span className="h-0 flex-1 border-t-2 border-dashed border-sea/50" />
                  <svg viewBox="0 0 8 12" className="h-3 w-2 text-sea/70" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 1l5 5-5 5" />
                  </svg>
                </span>
              )}

              <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sea font-bold text-white">
                {i + 1}
              </span>
              <div className="lg:mt-4">
                <div className="flex items-center gap-2">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-seaDark" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {step.icon}
                  </svg>
                  <h3 className="font-semibold">{step.title}</h3>
                </div>
                <p className="mt-1.5 text-sm text-deep/70">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CipherInfoCard({ cipher, index }) {
  const [ref, inView] = useInView();
  const shape = blobShapes[cipher.blob % blobShapes.length];
  const color = blobColors[cipher.blob % blobColors.length];

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <Link to={`/cipher/${cipher.id}`} className="cipher-card group flex flex-col items-center text-center">
        <div className="relative h-32 w-32 sm:h-36 sm:w-36">
          <div
            className="blob absolute inset-2"
            style={{ backgroundColor: color, "--blob": shape.rest, "--blob-hover": shape.hover }}
            aria-hidden="true"
          />
          <ImageSlot
            src={cipher.image}
            alt={`Illustration for the ${cipher.name} cipher`}
            label={cipher.image}
            className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] transition-transform duration-300 group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5"
          />
        </div>
        <h3 className="mt-4 text-lg font-semibold">{cipher.name}</h3>
        <div className="mt-2">
          <TypeTag type={cipher.type} />
        </div>
        <p className="mt-3 max-w-[210px] text-sm text-deep/70">{cipherInfo[cipher.id]}</p>
        <span className="mt-3 text-sm font-semibold text-seaDark group-hover:underline">Try it →</span>
      </Link>
    </div>
  );
}

function CipherShowcase() {
  return (
    <section className="px-4 pt-24 md:px-8" aria-labelledby="ciphers-about-title">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          id="ciphers-about-title"
          title="The five ciphers"
          subtitle="Each one has its own animation, step table and code."
        />
        <div className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-12 sm:gap-x-6">
          {ciphers.map((cipher, index) => (
            <div key={cipher.id} className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)] lg:w-[calc(20%-1.2rem)]">
              <CipherInfoCard cipher={cipher} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BuiltWith() {
  return (
    <section className="px-4 pt-20 md:px-8" aria-labelledby="built-title">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="built-title" className="text-sm font-semibold uppercase tracking-[0.2em] text-deep/65">
          Built with
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {tools.map((tool) => (
            <li key={tool} className="rounded-full border border-deep/15 bg-surface px-4 py-1.5 text-sm font-medium">
              {tool}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-2xl text-sm text-deep/70">
          Everything runs in your browser. The code of every cipher is shown on its page.
        </p>
      </div>
    </section>
  );
}

// "Muhammad Faizan" -> "MF"
function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

function Member({ member }) {
  const [failed, setFailed] = useState(false);
  return (
    <li className="flex flex-col items-center rounded-2xl bg-surface p-5 text-center shadow-md shadow-shade/5">
      {member.avatar && !failed ? (
        <img
          src={`${import.meta.env.BASE_URL}images/pfp/${encodeURIComponent(member.avatar)}`}
          alt={member.name}
          onError={() => setFailed(true)}
          className="h-16 w-16 rounded-full object-cover"
        />
      ) : (
        <span
          className="flex h-16 w-16 items-center justify-center rounded-full bg-seafoam text-lg font-bold"
          aria-hidden="true"
        >
          {initials(member.name)}
        </span>
      )}
      <p className="mt-3 font-semibold leading-snug">{member.name}</p>
      <p className="mt-0.5 text-sm text-deep/65">{member.cipher} cipher</p>
    </li>
  );
}

function Team() {
  return (
    <section id="about-team" className="scroll-mt-24 px-4 pt-20 md:px-8" aria-labelledby="about-team-title">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle id="about-team-title" title="The team" subtitle="Five students, five ciphers." />
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {team.map((member) => (
            <Member key={member.name} member={member} />
          ))}
        </ul>
        <p className="mt-4 text-sm text-deep/65">Information Security course project.</p>
      </div>
    </section>
  );
}

function GoodToKnow() {
  return (
    <section className="px-4 pt-20 md:px-8" aria-label="Good to know">
      <div className="mx-auto flex max-w-[1240px] items-start gap-3 rounded-2xl bg-seafoam/60 px-5 py-4 sm:items-center">
        <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0 text-seaDark sm:mt-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5M12 8h.01" />
        </svg>
        <p className="text-[15px]">
          <strong>Good to know:</strong> Classical ciphers are part of history. They are fun to study, but they are not
          secure. Real systems use modern standards such as AES and RSA.
        </p>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="px-4 pt-20 md:px-8" aria-labelledby="cta-title">
      <div className="mx-auto max-w-[640px] rounded-2xl bg-surface p-8 text-center shadow-lg shadow-shade/10">
        <h2 id="cta-title" className="text-2xl font-bold">
          Ready to try one?
        </h2>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to={`/cipher/${ciphers[0].id}`}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-sea px-7 font-semibold text-white transition hover:bg-seaHover active:translate-y-px"
          >
            Open Playground →
          </Link>
          {GITHUB_URL && (
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-deep/25 px-7 font-semibold transition hover:bg-foam active:translate-y-px"
            >
              View on GitHub
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// The page
// ---------------------------------------------------------------------------

export default function About() {
  // Tab title for this page
  useEffect(() => {
    const before = document.title;
    document.title = "About | CipherLab";
    return () => {
      document.title = before;
    };
  }, []);

  function scrollToTeam() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("about-team")
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero onMeetTeam={scrollToTeam} />
        <Why />
        <HowItWorks />
        <CipherShowcase />
        <BuiltWith />
        <Team />
        <GoodToKnow />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
