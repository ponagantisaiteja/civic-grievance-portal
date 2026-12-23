import { CheckCircle2, AlertCircle, X } from "lucide-react";

export default function Toast({ toast, onClose }) {
if (!toast) return null;
const isError = toast.type === "error";

return (
<div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border bg-white text-sm font-medium max-w-sm">
    {isError ? (
    <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
    ) : (
    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
    )}
    <span className="text-slate-800">{toast.message}</span>
    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 ml-1">
    <X className="w-4 h-4" />
    </button>
</div>
);
}