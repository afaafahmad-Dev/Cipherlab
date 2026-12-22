import { useState } from "react";
import team from "../data/team.js";

// "Member Name 1" -> "MN" (first letter of the first two words)
function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

function MemberCard({ member }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <li className="flex w-full max-w-sm items-center gap-3.5 rounded-2xl bg-white px-6 py-5 shadow-md shadow-deep/5 md:w-auto md:max-w-none">
      {member.avatar && !imgFailed ? (
        <img
          src={`${import.meta.env.BASE_URL}images/pfp/${encodeURIComponent(member.avatar)}`}
          alt={member.name}
          onError={() => setImgFailed(true)}
          className="h-11 w-11 shrink-0 rounded-full object-cover"
        />
      ) : (
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-seafoam text-sm font-bold text-deep"
          aria-hidden="true"
        >
          {initials(member.name)}
        </span>
      )}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold leading-snug">{member.name}</p>
          {member.role && (
            <span className="rounded-full bg-seafoam px-2.5 py-0.5 text-[11px] font-semibold text-seaDark">
              {member.role}
            </span>
          )}
        </div>
        <p className="mt-0.5 font-mono text-xs text-deep/60">{member.rollNumber}</p>
        <p className="mt-0.5 text-sm text-deep/65">{member.cipher}</p>
      </div>
    </li>
  );
}

export default function TeamSection() {
  const firstRow = team.slice(0, 3);
  const secondRow = team.slice(3);

  return (
    <section id="team" className="scroll-mt-24 px-4 pt-24 md:px-8" aria-labelledby="team-title">
      <div className="mx-auto max-w-[1240px]">
        <h2
          id="team-title"
          className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-deep/65"
        >
          Built by our team · Information Security project
        </h2>

        <ul className="mt-8 flex flex-wrap justify-center gap-4">
          {firstRow.map((member) => (
            <MemberCard key={member.name} member={member} />
          ))}
        </ul>

        <ul className="mt-4 flex flex-wrap justify-center gap-4">
          {secondRow.map((member) => (
            <MemberCard key={member.name} member={member} />
          ))}
        </ul>
      </div>
    </section>
  );
}
