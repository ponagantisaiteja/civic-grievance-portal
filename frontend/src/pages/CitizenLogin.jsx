import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Users, ArrowLeft, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function CitizenLogin({ showToast }) {
const [identifier, setIdentifier] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);
const { login } = useAuth();
const navigate = useNavigate();

const handleSubmit = async (e) => {
e.preventDefault();
if (!identifier.trim() || !password) return;
setLoading(true);
try {
    const loggedUser = await login(identifier.trim(), password);
    showToast(`Welcome back, ${loggedUser.fullName}!`);
    navigate(loggedUser.role === "ADMIN" ? "/office" : "/citizen");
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

    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
        <Users className="w-6 h-6" />
    </div>
    <h1 className="text-2xl font-bold text-slate-900 mb-1">Citizen Login</h1>
    <p className="text-sm text-slate-500 mb-6">
        Sign in with your email or phone number to submit and track complaints.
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
            placeholder="you@example.com or 9876543210"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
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
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
        />
        </div>
        <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
        >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        {loading ? "Signing in..." : "Sign In"}
        </button>
    </form>

    <p className="text-center text-sm text-slate-500 mt-6">
        New here?{" "}
        <Link to="/register" className="text-blue-700 hover:underline font-semibold">
        Create an account
        </Link>
    </p>
    </div>
</div>
);
}