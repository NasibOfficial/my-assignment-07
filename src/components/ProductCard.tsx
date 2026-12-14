import Link from "next/link";
type Props = {
  id: number;
  name: string;
  unit: string;
  price: number;
  change: number;
  icon?: string;
  image?: string;
};
export default function ProductCard({
  id,
  name,
  unit,
  price,
  change,
  icon,
  image,
}: Props) {
  const up = change > 0;
  const down = change < 0;
  const badgeStyle = up
    ? "bg-red-50 text-red-600"
    : down
      ? "bg-green-50 text-green-700"
      : "bg-base-200 text-base-content/50";
  const badgeText = up
    ? `▲ ${change}%`
    : down
      ? `▼ ${Math.abs(change)}%`
      : "— 0.0%";
  return (
    <Link
      href={`/product/${id}`}
      className="block rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm transition hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-green-50 text-2xl">
          {icon ?? "🛒"}
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold">{name}</h3>
          <p className="text-[11px] text-base-content/50">{unit}</p>
        </div>
      </div>
      <p className="mt-4 text-[11px] text-base-content/50">আজকের দাম</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <span className="text-base font-extrabold">
          {price}{" "}
          <span className="text-xs font-semibold text-base-content/70">
            টাকা
          </span>
        </span>
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
        >
          {badgeText}
        </span>
      </div>
    </Link>
  );
}
