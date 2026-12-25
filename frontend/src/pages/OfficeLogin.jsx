import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Building2, ArrowLeft, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function OfficeLogin({ showToast }) {
const [identifier, setIdentifier] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);
const { login, logout } = useAuth();
const navigate = useNavigate();

const handleSubmit = async (e) => {
e.preventDefault();
if (!identifier.trim() || !password) return;
setLoading(true);
try {
    const loggedUser = await login(identifier.trim(), password);
    if (loggedUser.role !== "ADMIN") {
    logout();
    showToast("Access denied: Admin account required.", "error");
    return;
    }
    showToast(`Welcome, ${loggedUser.fullName}!`);
    navigate("/office");
} catch (err) {
    showToast(err.message || "Invalid email/phone or password", "error");
} finally {
    setLoading(false);
}
};

return (
<div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm max-w-md w-full p-8">
    <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6"
    >
        <ArrowLeft className="w-4 h-4" /> Back to Home
    </Link>

    <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
        <Building2 className="w-6 h-6" />
    </div>
    <h1 className="text-2xl font-bold text-slate-900 mb-1">Office Portal Login</h1>
    <p className="text-sm text-slate-500 mb-6">
        Authorized municipal officers only.
    </p>

    <form onSubmit={handleSubmit} className="space-y-4">
        <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
            Email or Phone Number
        </label>
        <input
            required
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="admin@civic.gov or 9876543210"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500"
        />
        </div>
        <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
            Password
        </label>
        <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500"
        />
        </div>
        <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
        >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        {loading ? "Signing in..." : "Sign In to Office Portal"}
        </button>
    </form>
    </div>
</div>
);
}