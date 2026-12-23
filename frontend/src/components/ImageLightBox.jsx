import { X } from "lucide-react";

export default function ImageLightBox({ imageUrl, onClose }) {
if (!imageUrl) return null;

return (
<div
    className="fixed inset-0 z-50 bg-slate-900/80 flex items-center justify-center p-4"
    onClick={onClose}
>
    <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
    <button
        onClick={onClose}
        className="absolute -top-10 right-0 text-white hover:text-slate-300 flex items-center gap-1 text-sm"
    >
        <X className="w-5 h-5" /> Close
    </button>
    <img
        src={imageUrl}
        alt="Complaint evidence"
        className="w-full max-h-[80vh] object-contain rounded-xl bg-black"
    />
    </div>
</div>
);
}