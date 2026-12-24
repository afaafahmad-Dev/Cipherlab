import { useEffect, useRef } from "react";

// Every step as a table row. The current row is highlighted.
export default function StepTable({ steps, done }) {
  const box = useRef(null);

  // Keep the current row in view inside the table (the page itself does not scroll)
  useEffect(() => {
    const box_ = box.current;
    const row = box_?.querySelector('[data-current="true"]');
    if (box_ && row) {
      box_.scrollTop = row.offsetTop - box_.clientHeight / 2 + row.clientHeight / 2;
    }
  }, [done]);

  return (
    <section className="rounded-2xl bg-surface p-5 shadow-lg shadow-shade/10" aria-labelledby="trace-title">
      <h2 id="trace-title" className="text-lg font-bold">
        Step trace
      </h2>
      <div ref={box} className="relative mt-4 max-h-72 overflow-y-auto rounded-xl border border-deep/10">
        <table className="w-full text-left text-sm">
          <thead className="sticky top-0 bg-foam text-deep/65">
            <tr>
              <th className="w-14 px-3 py-2 font-semibold">#</th>
              <th className="px-3 py-2 font-semibold">What happens</th>
            </tr>
          </thead>
          <tbody>
            {steps.map((step, i) => {
              const isCurrent = i === done - 1;
              const isFuture = i >= done;
              return (
                <tr
                  key={i}
                  data-current={isCurrent}
                  className={`border-t border-deep/5 ${isCurrent ? "bg-seafoam/70 font-semibold" : ""} ${
                    isFuture ? "text-deep/40" : ""
                  }`}
                >
                  <td className="px-3 py-2 font-mono">{i + 1}</td>
                  <td className="px-3 py-2">{step.text}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
