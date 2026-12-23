export function StatusBadge({ status }) {
  const styles = {
    PENDING_AI: "bg-amber-100 text-amber-800 border-amber-200",
    TRIAGED: "bg-blue-100 text-blue-800 border-blue-200",
    DUPLICATE: "bg-purple-100 text-purple-800 border-purple-200",
    RESOLVED: "bg-emerald-100 text-emerald-800 border-emerald-200",
  };
  const cls = styles[status] || "bg-slate-100 text-slate-700 border-slate-200";
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cls}`}>
      {status || "UNKNOWN"}
    </span>
  );
}

export function SeverityBadge({ severity, score }) {
  if (!severity) return null;
  const styles = {
    HIGH: "bg-red-100 text-red-700 border-red-200",
    MEDIUM: "bg-orange-100 text-orange-700 border-orange-200",
    LOW: "bg-slate-100 text-slate-700 border-slate-200",
  };
  const cls = styles[severity] || "bg-slate-100 text-slate-700 border-slate-200";
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cls}`}>
      {severity} {score != null ? `(${score})` : ""}
    </span>
  );
}