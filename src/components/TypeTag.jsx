// Pill that shows the cipher type. Only two styles, both in the cold palette.
const styles = {
  Substitution: { pill: "bg-sea/15 text-seaDark", dot: "bg-sea" },
  Transposition: { pill: "bg-aqua/15 text-aquaDark", dot: "bg-aqua" },
};

export default function TypeTag({ type }) {
  const style = styles[type] ?? styles.Substitution;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${style.pill}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {type}
    </span>
  );
}
