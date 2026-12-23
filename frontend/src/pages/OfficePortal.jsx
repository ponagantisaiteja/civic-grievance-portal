import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, RefreshCw, Loader2, CheckCircle2, X, LogOut, Trash2 } from "lucide-react";
import { getOfficeComplaints, resolveComplaint, deleteComplaint } from "../lib/api";
import { StatusBadge, SeverityBadge } from "../components/Badges";
import { useAuth } from "../context/AuthContext";

const OFFICES = [
  "All Offices",
    "Electrical Department",
    "Waste Management",
    "Street Lighting Department",
    "Water Supply Department",
    "Roads & Infrastructure",
    ];

    const STATUSES = ["ALL", "TRIAGED", "DUPLICATE", "PENDING_AI", "RESOLVED"];

    export default function OfficePortal({ onNavigate, showToast, onOpenImage }) {
    const { user, logout } = useAuth();

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedOffice, setSelectedOffice] = useState(user?.department || "All Offices");
    const [customOffice, setCustomOffice] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    // Resolve modal
    const [activeComplaint, setActiveComplaint] = useState(null);
    const [remarks, setRemarks] = useState("");
    const [resolving, setResolving] = useState(false);

    const fetchComplaints = useCallback(async () => {
        setLoading(true);
        try {
        const params = {};
        const officeVal = customOffice.trim() || (selectedOffice !== "All Offices" ? selectedOffice : "");
        if (officeVal) params.office = officeVal;
        if (statusFilter !== "ALL") params.status = statusFilter;

        const res = await getOfficeComplaints(params);
        setComplaints(res.data || []);
        } catch {
        showToast("Could not load complaints. Make sure office-resolution-service is running on port 8083.", "error");
        } finally {
        setLoading(false);
        }
    }, [selectedOffice, customOffice, statusFilter, showToast]);

    useEffect(() => {
        fetchComplaints();
    }, [fetchComplaints]);

    const handleResolveSubmit = async (e) => {
        e.preventDefault();
        if (!remarks.trim()) {
        showToast("Please enter resolution remarks.", "error");
        return;
        }
        setResolving(true);
        try {
        await resolveComplaint(activeComplaint.id, remarks.trim());
        showToast("Complaint marked as RESOLVED!");
        setActiveComplaint(null);
        setRemarks("");
        fetchComplaints();
        } catch {
        showToast("Failed to resolve complaint.", "error");
        } finally {
        setResolving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to permanently delete this resolved complaint?")) {
        return;
        }
        try {
        await deleteComplaint(id);
        showToast("Complaint deleted.");
        setComplaints((prev) => prev.filter((c) => c.id !== id));
        } catch {
        showToast("Failed to delete complaint.", "error");
        }
    };

    const handleLogout = () => {
        logout();
        onNavigate("home");
    };

    // KPI calculations
    const total = complaints.length;
    const pendingTriaged = complaints.filter((c) => c.status === "PENDING_AI" || c.status === "TRIAGED").length;
    const highPriority = complaints.filter((c) => c.severity === "HIGH").length;
    const duplicates = complaints.filter((c) => c.status === "DUPLICATE").length;
    const resolved = complaints.filter((c) => c.status === "RESOLVED").length;

    return (
        <div className="min-h-screen bg-slate-50">
        <header className="bg-white border-b border-slate-200 px-6 py-4">
            <div className="max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
                <button onClick={() => onNavigate("home")} className="p-2 rounded-lg hover:bg-slate-100 text-slate-600">
                <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                <h1 className="font-bold text-slate-900 text-lg">Office Resolution Portal</h1>
                <p className="text-xs text-slate-500">
                    {user?.email ? `${user.email} • ` : ""}{selectedOffice}
                </p>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <button
                onClick={fetchComplaints}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50"
                >
                <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} /> Refresh
                </button>
                <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-semibold hover:bg-red-100"
                >
                <LogOut className="w-4 h-4" /> Logout
                </button>
            </div>
            </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-6 space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
                { label: "Total", value: total, color: "text-slate-900" },
                { label: "Pending / Triaged", value: pendingTriaged, color: "text-blue-700" },
                { label: "High Priority", value: highPriority, color: "text-red-600" },
                { label: "Duplicates", value: duplicates, color: "text-purple-700" },
                { label: "Resolved", value: resolved, color: "text-emerald-700" },
            ].map((kpi) => (
                <div key={kpi.label} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                <span className="text-xs font-medium text-slate-500">{kpi.label}</span>
                <p className={`text-2xl font-extrabold mt-1 ${kpi.color}`}>{kpi.value}</p>
                </div>
            ))}
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center gap-3 justify-between">
            <div className="flex flex-wrap gap-2">
                {STATUSES.map((st) => (
                <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                    statusFilter === st
                        ? "bg-blue-700 text-white border-blue-700"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                >
                    {st}
                </button>
                ))}
            </div>

            <div className="flex flex-wrap gap-2">
                <select
                value={selectedOffice}
                onChange={(e) => setSelectedOffice(e.target.value)}
                className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white"
                >
                {OFFICES.map((o) => (
                    <option key={o} value={o}>{o}</option>
                ))}
                </select>
                <input
                value={customOffice}
                onChange={(e) => setCustomOffice(e.target.value)}
                placeholder="Custom office..."
                className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm w-40"
                />
            </div>
            </div>

            {/* Queue */}
            {loading ? (
            <div className="py-16 flex justify-center text-slate-500 gap-2">
                <Loader2 className="w-5 h-5 animate-spin" /> Loading complaints...
            </div>
            ) : complaints.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
                No complaints match the current filters.
            </div>
            ) : (
            <div className="space-y-4">
                {complaints.map((c) => (
                <div key={c.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col md:flex-row gap-5 justify-between">
                    <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge status={c.status} />
                        <SeverityBadge severity={c.severity} score={c.priorityScore} />
                        {c.reportCount > 1 && (
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800">
                            {c.reportCount} reports
                        </span>
                        )}
                    </div>
                    <h3 className="font-bold text-slate-900">
                        {c.category || "Uncategorized"} — <span className="text-blue-700">{c.assignedOffice || "Unassigned"}</span>
                    </h3>
                    <p className="text-sm text-slate-700">{c.aiSummary || c.description}</p>
                    <p className="text-xs text-slate-500">
                        <b>Region:</b> {c.region} • <b>By:</b> {c.citizenName} • <b>ID:</b> {c.id}
                    </p>

                    {c.status === "RESOLVED" && c.resolutionRemarks && (
                        <div className="mt-2 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 text-xs text-emerald-900">
                        <b>Resolved:</b> {c.resolutionRemarks}
                        </div>
                    )}
                    </div>

                    <div className="flex md:flex-col items-end justify-between gap-3 shrink-0">
                    {c.imageUrl && (
                        <img
                        src={c.imageUrl}
                        alt="Evidence"
                        onClick={() => onOpenImage(c.imageUrl)}
                        className="w-28 h-20 object-cover rounded-lg border border-slate-200 cursor-pointer hover:opacity-90"
                        />
                    )}
                    {c.status !== "RESOLVED" ? (
                        <button
                        onClick={() => {
                            setActiveComplaint(c);
                            setRemarks("");
                        }}
                        className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold whitespace-nowrap"
                        >
                        Resolve Complaint
                        </button>
                    ) : (
                        <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1 text-emerald-700 text-xs font-semibold">
                            <CheckCircle2 className="w-4 h-4" /> Closed
                        </span>
                        <button
                            onClick={() => handleDelete(c.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-100"
                        >
                            <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                        </div>
                    )}
                    </div>
                </div>
                ))}
            </div>
            )}
        </main>

        {/* Resolve Modal */}
        {activeComplaint && (
            <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
            <form
                onSubmit={handleResolveSubmit}
                className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4"
            >
                <div className="flex items-center justify-between">
                <h2 className="font-bold text-lg text-slate-900">Resolve Complaint</h2>
                <button type="button" onClick={() => setActiveComplaint(null)} className="text-slate-400 hover:text-slate-600">
                    <X className="w-5 h-5" />
                </button>
                </div>

                <p className="text-sm text-slate-600">{activeComplaint.aiSummary || activeComplaint.description}</p>

                <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Resolution Remarks</label>
                <textarea
                    required
                    rows={3}
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Describe what action was taken..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>

                <div className="flex justify-end gap-2">
                <button
                    type="button"
                    onClick={() => setActiveComplaint(null)}
                    className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={resolving}
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center gap-2"
                >
                    {resolving && <Loader2 className="w-4 h-4 animate-spin" />}
                    Mark as Resolved
                </button>
                </div>
            </form>
            </div>
        )}
        </div>
    );
}