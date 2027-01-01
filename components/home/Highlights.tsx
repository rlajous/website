import { HIGHLIGHTS } from "@/constants/profile";

/** Row of resume figures on the home page. */
export default function Highlights() {
  return (
    <dl className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4" aria-label="Highlights">
      {HIGHLIGHTS.map(({ value, label }) => (
        <div key={label} className="flex flex-col rounded-lg border bg-card p-3">
          <dt className="order-2 text-xs text-muted-foreground">{label}</dt>
          <dd className="order-1 text-2xl font-black text-card-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
