import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, Upload, MapPin, Copy, Search, Loader2, CheckCircle2, LogOut, History } from "lucide-react";
import { submitComplaint, getComplaintById, getMyComplaints } from "../lib/api";
import { StatusBadge, SeverityBadge } from "../components/Badges";
import { useAuth } from "../context/AuthContext";

export default function CitizenPortal({ onNavigate, showToast, onOpenImage }) {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("submit");

  // Submit form state
  const [citizenName, setCitizenName] = useState(user?.fullName || user?.name || "");
  const [description, setDescription] = useState("");
  const [region, setRegion] = useState("Karimnagar");
  const [latitude, setLatitude] = useState("18.4386");
  const [longitude, setLongitude] = useState("79.1288");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  // Track & History state
  const [trackId, setTrackId] = useState("");
  const [tracking, setTracking] = useState(false);
  const [tracked, setTracked] = useState(null);
  const [myComplaints, setMyComplaints] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const loadMyComplaints = useCallback(async () => {
    setLoadingHistory(true);
    try {
      const res = await getMyComplaints();
      setMyComplaints(res.data || []);
    } catch {
      // Silently ignore if token is expired; ProtectedRoute will handle redirect on re-login
    } finally {
      setLoadingHistory(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === "track") {
      loadMyComplaints();
    }
  }, [activeTab, loadMyComplaints]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      showToast("Geolocation is not supported by your browser.", "error");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude.toFixed(6));
        setLongitude(pos.coords.longitude.toFixed(6));
        showToast("Current location captured!");
      },
      () => showToast("Could not retrieve your location.", "error")
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      showToast("Please attach photo evidence.", "error");
      return;
    }
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("citizenName", citizenName);
      formData.append("description", description);
      formData.append("region", region);
      formData.append("latitude", latitude);
      formData.append("longitude", longitude);
      formData.append("image", imageFile);

      const res = await submitComplaint(formData);
      setSubmitted(res.data);
      setTrackId(res.data.id);
      setDescription("");
      setImageFile(null);
      setPreviewUrl(null);
      showToast("Complaint submitted successfully!");
    } catch {
      showToast("Failed to submit complaint. Please sign in again if your session expired.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrack = async (e, overrideId) => {
    if (e) e.preventDefault();
    const idToFetch = (overrideId || trackId).trim();
    if (!idToFetch) return;
    setTracking(true);
    try {
      const res = await getComplaintById(idToFetch);
      setTracked(res.data);
    } catch {
      setTracked(null);
      showToast("Complaint not found.", "error");
    } finally {
      setTracking(false);
    }
  };

  const copyId = (id) => {
    navigator.clipboard.writeText(id);
    showToast("Complaint ID copied!");
  };

  const handleLogout = () => {
    logout();
    onNavigate("home");
  };

  const stepIndex = !tracked
    ? 0
    : tracked.status === "RESOLVED"
    ? 3
    : tracked.status === "TRIAGED" || tracked.status === "DUPLICATE"
    ? 2
    : 1;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate("home")}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-bold text-slate-900 text-lg">Citizen Portal</h1>
              <p className="text-xs text-slate-500">
                {user?.fullName || user?.name
                  ? `Signed in as ${user.fullName || user.name}`
                  : "Submit and track civic grievances"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab("submit")}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition ${
                  activeTab === "submit" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600"
                }`}
              >
                Submit Complaint
              </button>
              <button
                onClick={() => setActiveTab("track")}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition ${
                  activeTab === "track" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600"
                }`}
              >
                Track Status
              </button>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-100"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {activeTab === "submit" ? (
          <div className="space-y-6">
            {submitted && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
                <div className="flex items-center justify-between flex-wrap gap-3 mb-2">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold">
                    <CheckCircle2 className="w-5 h-5" /> Complaint Submitted
                  </div>
                  <StatusBadge status={submitted.status} />
                </div>
                <p className="text-sm text-emerald-900 mb-3">
                  Your Complaint ID:{" "}
                  <code className="bg-white px-2 py-0.5 rounded border border-emerald-200 font-mono">
                    {submitted.id}
                  </code>
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => copyId(submitted.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-emerald-300 text-emerald-800 text-xs font-semibold hover:bg-emerald-100"
                  >
                    <Copy className="w-3.5 h-3.5" /> Copy ID
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("track");
                      handleTrack(null, submitted.id);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
                  >
                    Track This Complaint
                  </button>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-5"
            >
              <h2 className="text-lg font-bold text-slate-900">Report a New Civic Issue</h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
                  <input
                    required
                    value={citizenName}
                    onChange={(e) => setCitizenName(e.target.value)}
                    placeholder="e.g. Saiteja"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Region</label>
                  <input
                    required
                    list="region-suggestions"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <datalist id="region-suggestions">
                    <option value="Karimnagar" />
                    <option value="Hyderabad" />
                    <option value="Warangal" />
                  </datalist>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Issue Description
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue clearly (location, severity, landmark)..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-sm font-medium text-slate-700">GPS Coordinates</label>
                  <button
                    type="button"
                    onClick={handleUseLocation}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                  >
                    <MapPin className="w-3.5 h-3.5" /> Use My Current Location
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    required
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    placeholder="Latitude"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                  />
                  <input
                    required
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    placeholder="Longitude"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Photo Evidence
                </label>
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl p-6 cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="max-h-48 rounded-lg object-contain"
                    />
                  ) : (
                    <>
                      <Upload className="w-7 h-7 text-slate-400 mb-2" />
                      <span className="text-sm text-slate-600 font-medium">
                        Click to upload an image
                      </span>
                      <span className="text-xs text-slate-400">PNG, JPG up to 10MB</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {submitting ? "Submitting..." : "Submit Complaint"}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <form
              onSubmit={handleTrack}
              className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex gap-3"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={trackId}
                  onChange={(e) => setTrackId(e.target.value)}
                  placeholder="Enter Complaint UUID"
                  className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                disabled={tracking}
                className="px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold flex items-center gap-2"
              >
                {tracking && <Loader2 className="w-4 h-4 animate-spin" />}
                Track
              </button>
            </form>

            {tracked && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
                <div className="flex items-center justify-between text-xs font-semibold">
                  {["Submitted", "AI Triaged", "Resolved"].map((label, i) => {
                    const active = stepIndex >= i + 1;
                    return (
                      <div key={label} className="flex-1 flex flex-col items-center relative">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center mb-1 ${
                            active ? "bg-blue-700 text-white" : "bg-slate-200 text-slate-500"
                          }`}
                        >
                          {i + 1}
                        </div>
                        <span className={active ? "text-blue-700" : "text-slate-400"}>{label}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={tracked.status} />
                  <SeverityBadge severity={tracked.severity} score={tracked.priorityScore} />
                  {tracked.reportCount > 1 && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                      {tracked.reportCount} citizens reported this issue
                    </span>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-3 rounded-lg bg-slate-50">
                    <span className="text-xs text-slate-500 block">Category</span>
                    <span className="font-semibold text-slate-900">
                      {tracked.category || "Analyzing by AI..."}
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50">
                    <span className="text-xs text-slate-500 block">Assigned Office</span>
                    <span className="font-semibold text-slate-900">
                      {tracked.assignedOffice || "Analyzing by AI..."}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase text-slate-500 mb-1">AI Summary</h3>
                  <p className="text-sm text-slate-800">
                    {tracked.aiSummary || tracked.description}
                  </p>
                </div>

                {tracked.duplicateOfId && (
                  <p className="text-xs text-purple-700 bg-purple-50 border border-purple-200 rounded-lg p-3">
                    Linked as duplicate of Complaint ID:{" "}
                    <code className="font-mono">{tracked.duplicateOfId}</code>
                  </p>
                )}

                {tracked.imageUrl && (
                  <img
                    src={tracked.imageUrl}
                    alt="Complaint evidence"
                    onClick={() => onOpenImage(tracked.imageUrl)}
                    className="max-h-56 rounded-xl cursor-pointer hover:opacity-90 border border-slate-200"
                  />
                )}

                {tracked.status === "RESOLVED" && tracked.resolutionRemarks && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                    <h4 className="text-xs font-bold uppercase text-emerald-700 mb-1">
                      Resolution Remarks
                    </h4>
                    <p className="text-sm text-emerald-900">{tracked.resolutionRemarks}</p>
                  </div>
                )}
              </div>
            )}

            {/* My Complaints History */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <History className="w-4 h-4 text-blue-700" />
                <h3 className="font-bold text-slate-900">My Complaint History</h3>
              </div>

              {loadingHistory ? (
                <div className="py-8 flex justify-center text-slate-500 gap-2 text-sm">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading your history...
                </div>
              ) : myComplaints.length === 0 ? (
                <p className="text-sm text-slate-500 py-4 text-center">
                  You haven't submitted any complaints yet.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {myComplaints.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setTrackId(c.id);
                        setTracked(c);
                      }}
                      className="w-full text-left py-3.5 hover:bg-slate-50 px-2 rounded-lg transition flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {c.category || "Civic Issue"} — {c.region}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {c.aiSummary || c.description}
                        </p>
                      </div>
                      <StatusBadge status={c.status} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}