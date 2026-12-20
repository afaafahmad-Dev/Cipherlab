import { Link } from "react-router-dom";
import ImageSlot from "./ImageSlot.jsx";
import TypeTag from "./TypeTag.jsx";
import useInView from "../lib/useInView.js";

// Five different organic shapes (border-radius values) and their hover versions.
const blobShapes = [
  { rest: "60% 40% 30% 70% / 60% 30% 70% 40%", hover: "40% 60% 60% 40% / 50% 60% 40% 50%" },
  { rest: "40% 60% 70% 30% / 40% 50% 60% 50%", hover: "60% 40% 40% 60% / 60% 40% 60% 40%" },
  { rest: "55% 45% 45% 55% / 65% 35% 65% 35%", hover: "45% 55% 60% 40% / 40% 60% 40% 60%" },
  { rest: "30% 70% 60% 40% / 50% 60% 40% 50%", hover: "55% 45% 35% 65% / 60% 40% 60% 40%" },
  { rest: "65% 35% 40% 60% / 45% 55% 45% 55%", hover: "35% 65% 55% 45% / 55% 45% 55% 45%" },
];

// Soft cold tints, one per card
const blobColors = ["#BFEFE3", "#CDEBF7", "#D6F5E8", "#A8E6DA", "#D9EEF7"];

export default function CipherCard({ cipher, index }) {
  const [ref, inView] = useInView();
  const shape = blobShapes[cipher.blob % blobShapes.length];
  const color = blobColors[cipher.blob % blobColors.length];

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <Link
        to={`/cipher/${cipher.id}`}
        className="cipher-card group flex flex-col items-center text-center"
      >
        {/* Blob behind, illustration in front (slightly bigger than the blob) */}
        <div className="relative h-40 w-40 sm:h-44 sm:w-44">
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

        <h3 className="mt-5 text-lg font-semibold">{cipher.name}</h3>
        <p className="mt-1 text-sm text-deep/65">{cipher.tagline}</p>
        <div className="mt-3">
          <TypeTag type={cipher.type} />
        </div>
      </Link>
    </div>
  );
}
