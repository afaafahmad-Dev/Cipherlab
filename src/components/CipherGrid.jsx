import CipherCard from "./CipherCard.jsx";
import ciphers from "../data/ciphers.js";

export default function CipherGrid() {
  return (
    <section id="ciphers" className="scroll-mt-24 px-4 pt-20 md:px-8" aria-labelledby="ciphers-title">
      <div className="mx-auto max-w-[1240px]">
        <h2
          id="ciphers-title"
          className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-deep/65"
        >
          The Ciphers
        </h2>

        {/* flex-wrap + justify-center keeps the last row centered (2 columns on phones, 3 + 2 on tablets, 5 on desktop) */}
        <div className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-12 sm:gap-x-6">
          {ciphers.map((cipher, index) => (
            <div
              key={cipher.id}
              className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)] lg:w-[calc(20%-1.2rem)]"
            >
              <CipherCard cipher={cipher} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
