interface Props {
  value: string;
}

export default function StatusBadge({
  value,
}: Props) {
  const normalized = value.toLowerCase();

  const classes =
    normalized === "accepted" ||
    normalized === "healthy" ||
    normalized === "excellent" ||
    normalized === "low"
      ? "bg-emerald-500/15 text-emerald-400"

      : normalized === "pending" ||
        normalized === "warning" ||
        normalized === "medium"
      ? "bg-amber-500/15 text-amber-400"

      : "bg-red-500/15 text-red-400";

  return (
    <span
      className={`rounded-full px-4 py-2 text-xs font-semibold ${classes}`}
    >
      {value}
    </span>
  );
}