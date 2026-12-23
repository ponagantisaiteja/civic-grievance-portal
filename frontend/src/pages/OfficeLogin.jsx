import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Building2, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const DEPARTMENTS = [
"All Offices",
"Electrical Department",
"Waste Management",
"Street Lighting Department",
"Water Supply Department",
"Roads & Infrastructure",
];

export default function OfficeLogin({ showToast }) {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [department, setDepartment] = useState("All Offices");
const { loginOffice } = useAuth();
const navigate = useNavigate();

const handleSubmit = (e) => {
e.preventDefault();
if (!email.trim() || !password.trim()) return;
// Demo check: accepts any non-empty email/password for now
loginOffice(email.trim(), department);
showToast(`Signed in to ${department}`);
navigate("/office");
};

return (
<div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm max-w-md w-full p-8">
    <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Home
    </Link>

    <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
        <Building2 className="w-6 h-6" />
    </div>
    <h1 className="text-2xl font-bold text-slate-900 mb-1">Officer Login</h1>
    <p className="text-sm text-slate-500 mb-6">Authorized municipal department access only.</p>

    <form onSubmit={handleSubmit} className="space-y-4">
        <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Official Email</label>
        <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="officer@civic.gov.in"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500"
        />
        </div>
        <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
        <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500"
        />
        </div>
        <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
        <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
        >
            {DEPARTMENTS.map((d) => (
            <option key={d} value={d}>{d}</option>
            ))}
        </select>
        </div>
        <button
        type="submit"
        className="w-full py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm"
        >
        Enter Officer Dashboard
        </button>
    </form>
    </div>
</div>
);
}