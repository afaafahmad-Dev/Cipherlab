import { useState } from "react";

const tabs = [
  { id: "how", label: "How it works" },
  { id: "code", label: "Code" },
  { id: "weakness", label: "Weakness" },
];

// Three tabs. The text comes from the "explain" part of the cipher file,
// and the Code tab shows the real source file of the cipher.
export default function InfoTabs({ logic, source }) {
  const [active, setActive] = useState("how");

  const list = (items) => (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );

  return (
    <section className="rounded-2xl bg-surface p-5 shadow-lg shadow-shade/10" aria-label="About this cipher">
      <div role="tablist" className="flex gap-1 overflow-x-auto rounded-full bg-foam p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            type="button"
            id={`tab-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls="tab-panel"
            onClick={() => setActive(tab.id)}
            className={`min-h-[40px] shrink-0 flex-1 rounded-full px-4 text-sm font-semibold transition ${
              active === tab.id ? "bg-sea text-white" : "text-deep/70 hover:bg-surface"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div id="tab-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-5 text-[15px] leading-relaxed">
        {active === "how" && list(logic.explain?.how ?? ["Not written yet."])}
        {active === "weakness" && list(logic.explain?.weakness ?? ["Not written yet."])}
        {active === "code" && (
          <pre className="max-h-96 scope-light overflow-auto rounded-xl bg-deep p-4 dark:ring-1 dark:ring-white/10 font-mono text-xs leading-relaxed text-white/90">
            <code>{source}</code>
          </pre>
        )}
      </div>
    </section>
  );
}
