import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import TypeTag from "../components/TypeTag.jsx";
import CipherSidebar from "../components/cipher/CipherSidebar.jsx";
import Workspace from "../components/cipher/Workspace.jsx";
import ciphers from "../data/ciphers.js";
import { getCipherLogic, isReady } from "../ciphers/index.js";

// Concentric rings in the bottom-left background, matching Hero.
function Rings() {
  const rings = Array.from({ length: 9 }, (_, i) => 60 + i * 26);
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 560 560"
        className="absolute -bottom-32 -left-32 h-[360px] w-[360px] opacity-15 sm:-bottom-28 sm:-left-28"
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
    </div>
  );
}

// One page for every cipher. The page is the same; only the cipher file changes.
export default function CipherPage() {
  const { id } = useParams();
  const cipher = ciphers.find((c) => c.id === id);
  const { logic, source } = getCipherLogic(id);

  return (
    <>
      <Rings />
      <Navbar />
      <main className="relative z-10 mx-auto max-w-[1240px] px-4 pb-20 pt-8 md:px-8">
        {!cipher ? (
          <div className="mx-auto max-w-[720px] rounded-2xl bg-surface p-8 text-center shadow-lg shadow-shade/10">
            <h1 className="text-2xl font-bold">Cipher not found</h1>
            <Link
              to="/"
              className="mt-6 inline-flex min-h-[44px] items-center font-semibold text-seaDark underline decoration-sea/40 underline-offset-4 hover:decoration-sea"
            >
              ← Back to home
            </Link>
          </div>
        ) : (
          <div className="lg:flex lg:gap-8">
            <CipherSidebar activeId={cipher.id} />

            <div className="mt-6 min-w-0 flex-1 lg:mt-0">
              <header className="mb-6">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-4xl sm:text-5xl">{cipher.name}</h1>
                  <TypeTag type={cipher.type} />
                </div>
                <p className="mt-2 text-deep/65">{cipher.tagline}</p>
              </header>

              {isReady(logic) ? (
                // key={id} gives every cipher a fresh state when you switch
                <Workspace key={cipher.id} logic={logic} source={source} />
              ) : (
                <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-deep/20 bg-surface/60 p-8 text-center">
                  <p className="text-xl font-bold">Coming soon</p>
                  <p className="mt-2 max-w-md text-deep/65">
                    The {cipher.name} cipher is not added yet. Its animation will appear here as soon as the code is ready.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </>
  );
}
