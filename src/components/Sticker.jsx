// A small tilted label, like a sticker. It pops in once when the page loads.
export default function Sticker({ children, rotate = 0, delay = 0, className = "" }) {
  return (
    <span
      className={`inline-block animate-pop-in rounded-xl bg-seafoam px-4 py-2 text-sm font-semibold text-deep shadow-lg shadow-black/20 sm:text-base ${className}`}
      style={{ rotate: `${rotate}deg`, animationDelay: `${delay}ms` }}
    >
      {children}
    </span>
  );
}
