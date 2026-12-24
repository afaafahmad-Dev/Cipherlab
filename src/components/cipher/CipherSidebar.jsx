import { Link } from "react-router-dom";
import ciphers from "../../data/ciphers.js";
import { getCipherLogic, isReady } from "../../ciphers/index.js";

// List of all ciphers. A sidebar on big screens, a scrolling row of chips on phones.
export default function CipherSidebar({ activeId }) {
  return (
    <nav aria-label="Ciphers" className="lg:sticky lg:top-24 lg:w-56 lg:shrink-0 lg:self-start">
      <p className="mb-3 hidden px-3 text-sm font-semibold text-deep/65 lg:block">Ciphers</p>
      <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
        {ciphers.map((cipher) => {
          const active = cipher.id === activeId;
          const ready = isReady(getCipherLogic(cipher.id).logic);
          return (
            <li key={cipher.id} className="shrink-0">
              <Link
                to={`/cipher/${cipher.id}`}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[44px] items-center gap-3 rounded-full px-4 text-sm font-medium transition lg:rounded-xl ${
                  active ? "bg-surface text-deep shadow-md shadow-shade/10" : "text-deep/75 hover:bg-surface/70"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: cipher.accent }}
                  aria-hidden="true"
                />
                <span className="flex-1">{cipher.name}</span>
                {!ready && (
                  <span className="rounded-full bg-deep/10 px-2 py-0.5 text-[11px] font-semibold text-deep/65">
                    soon
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
