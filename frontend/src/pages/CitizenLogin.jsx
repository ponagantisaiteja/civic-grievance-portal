import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Users, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function CitizenLogin({ showToast }) {
const [name, setName] = useState("");
const [phone, setPhone] = useState("");
const { loginCitizen } = useAuth();
const navigate = useNavigate();

const handleSubmit = (e) => {
e.preventDefault();
if (!name.trim() || !phone.trim()) return;
loginCitizen(name.trim(), phone.trim());
showToast(`Welcome, ${name.trim()}!`);
navigate("/citizen");
};

return (
<div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm max-w-md w-full p-8">
    <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Home
    </Link>

    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
        <Users className="w-6 h-6" />
    </div>
    <h1 className="text-2xl font-bold text-slate-900 mb-1">Citizen Login</h1>
    <p className="text-sm text-slate-500 mb-6">Sign in to submit and track your complaints.</p>

    <form onSubmit={handleSubmit} className="space-y-4">
        <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
        <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Saiteja"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
        />
        </div>
        <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
        <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 9876543210"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
        />
        </div>
        <button
        type="submit"
        className="w-full py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm"
        >
        Enter Citizen Portal
        </button>
    </form>
    </div>
</div>
);
}