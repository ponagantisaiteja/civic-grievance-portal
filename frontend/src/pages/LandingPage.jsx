import {
  Users,
  Building2,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  FileText,
  MapPin,
  Droplets,
  Lightbulb,
  Trash2,
  Construction,
  ShieldCheck,
  Clock,
} from "lucide-react";

const ISSUE_CATEGORIES = [
  {
    title: "Water Leakage & Supply",
    desc: "Report burst pipes, dirty water, or low supply directly to Water Works.",
    icon: Droplets,
    color: "bg-blue-50 text-blue-600",
    image:
      "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=800&q=80",
    badge: "High Priority",
  },
  {
    title: "Roads & Potholes",
    desc: "Snap a photo of damaged roads or open drains for faster Public Works repair.",
    icon: Construction,
    color: "bg-amber-50 text-amber-600",
    image:
      "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80",
    badge: "Fast Dispatch",
  },
  {
    title: "Streetlights & Electrical",
    desc: "Fix dark streets, flickering lamps, and exposed wires to keep neighborhoods safe.",
    icon: Lightbulb,
    color: "bg-yellow-50 text-yellow-600",
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80",
    badge: "Safety First",
  },
  {
    title: "Waste & Sanitation",
    desc: "Overflowing bins or uncollected garbage routed straight to Waste Management.",
    icon: Trash2,
    color: "bg-emerald-50 text-emerald-600",
    image:
      "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=800&q=80",
    badge: "Clean City",
  },
];

const RESOLVED_STORIES = [
  {
    title: "Streetlight Restored at Main Junction",
    location: "Karimnagar • Electrical Dept",
    remarks: "Replaced faulty LED driver and tested pole lighting at night.",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80",
    time: "Resolved in 18 hrs",
  },
  {
    title: "Water Pipeline Leak Sealed",
    location: "Warangal • Water Works",
    remarks: "Emergency team repaired the joint valve and restored normal pressure.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    time: "Resolved in 9 hrs",
  },
  {
    title: "Market Road Garbage Cleared",
    location: "Hyderabad • Waste Management",
    remarks: "Area sanitized and additional collection bin installed for daily pickup.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    time: "Resolved in 6 hrs",
  },
];

export default function LandingPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200 px-6 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-700 text-white flex items-center justify-center font-bold shadow-sm">
              CG
            </div>
            <div>
              <span className="font-bold text-slate-900 text-lg leading-none block">
                Civic Grievance Portal
              </span>
              <span className="text-[11px] text-slate-500">
                Smart Municipal Care
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onNavigate("citizen")}
              className="px-4 py-2 rounded-lg text-sm font-semibold text-blue-700 hover:bg-blue-50 transition"
            >
              Citizen Login
            </button>
            <button
              onClick={() => onNavigate("office")}
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm transition"
            >
              Office Login
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-6 py-12 lg:py-16 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" /> AI-Powered Civic Resolution
            </span>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
              Together, We Build a{" "}
              <span className="text-blue-700">Cleaner, Safer City.</span>
            </h1>
            <p className="text-slate-600 text-base lg:text-lg leading-relaxed mb-8">
              Report potholes, water leaks, broken streetlights, or garbage issues
              with a quick photo. Our AI automatically prioritizes urgent issues
              and routes them to the right municipal office.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate("citizen")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm shadow-sm transition"
              >
                <Users className="w-4 h-4" /> Report an Issue
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate("office")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 hover:border-emerald-400 hover:bg-emerald-50 text-slate-800 font-semibold text-sm transition"
              >
                <Building2 className="w-4 h-4 text-emerald-600" /> Office Portal
              </button>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1000&q=80"
              alt="Modern city community"
              className="w-full h-80 lg:h-96 object-cover rounded-3xl shadow-xl border border-slate-200"
            />
            <div className="hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur px-4 py-3 rounded-2xl shadow-lg border border-slate-100 absolute -bottom-5 -left-5">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">1,240+ Issues Resolved</p>
                <p className="text-[11px] text-slate-500">Across 5 Municipal Departments</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Strip */}
        <section className="bg-blue-700 text-white py-8">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-extrabold">24/7</p>
              <p className="text-xs text-blue-100 mt-1">Instant Issue Reporting</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold">{"< 5s"}</p>
              <p className="text-xs text-blue-100 mt-1">AI Triage & Routing</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold">5+</p>
              <p className="text-xs text-blue-100 mt-1">Connected Departments</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold">100%</p>
              <p className="text-xs text-blue-100 mt-1">Transparent Live Tracking</p>
            </div>
          </div>
        </section>

        {/* Common Civic Issues */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Issues You Can Report
            </h2>
            <p className="text-slate-600 text-sm">
              Choose your neighborhood issue—snap a photo, share your GPS pin,
              and let our AI handle the rest.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ISSUE_CATEGORIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  onClick={() => onNavigate("citizen")}
                  className="cursor-pointer bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition group"
                >
                  <div className="h-36 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/95 text-slate-800 shadow-sm">
                      {item.badge}
                    </span>
                  </div>
                  <div className="p-5">
                    <div
                      className={`w-9 h-9 rounded-lg ${item.color} flex items-center justify-center mb-3`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-base mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Portal Role Cards */}
        <section className="max-w-6xl mx-auto px-6 pb-16">
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={() => onNavigate("citizen")}
              className="text-left bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-5">
                <Users className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Citizen Portal
              </h2>
              <p className="text-slate-600 text-sm mb-5">
                Submit a new complaint with photo evidence and GPS coordinates,
                or track the live status of an existing Complaint ID.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 group-hover:gap-2.5 transition-all">
                Open Citizen Portal <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              onClick={() => onNavigate("office")}
              className="text-left bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-300 transition group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5">
                <Building2 className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Department Office Portal
              </h2>
              <p className="text-slate-600 text-sm mb-5">
                Dedicated workspace for municipal officers to filter AI-triaged
                complaints, prioritize urgent hazards, and publish resolutions.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 group-hover:gap-2.5 transition-all">
                Open Office Portal <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </section>

        {/* Resolved Stories */}
        <section className="bg-white border-y border-slate-200 py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1">
                  <ShieldCheck className="w-4 h-4" /> Community Impact
                </span>
                <h2 className="text-3xl font-bold text-slate-900">
                  Recently Resolved Issues
                </h2>
              </div>
              <button
                onClick={() => onNavigate("citizen")}
                className="text-sm font-semibold text-blue-700 hover:underline"
              >
                Submit your issue →
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {RESOLVED_STORIES.map((story) => (
                <div
                  key={story.title}
                  className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                        <CheckCircle2 className="w-3 h-3" /> Resolved
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                        <Clock className="w-3 h-3" /> {story.time}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 mb-1">
                      {story.title}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mb-2.5">
                      <MapPin className="w-3.5 h-3.5" /> {story.location}
                    </p>
                    <p className="text-xs text-slate-700 bg-white border border-slate-200 rounded-lg p-3">
                      "{story.remarks}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Strip */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="bg-white rounded-2xl border border-slate-200 px-6 py-5 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600 shadow-sm">
            <span className="flex items-center gap-2 font-semibold text-slate-800">
              <FileText className="w-4 h-4 text-blue-600" /> 1. Citizen Submits
            </span>
            <span className="text-slate-300">→</span>
            <span className="flex items-center gap-2 font-semibold text-slate-800">
              <Sparkles className="w-4 h-4 text-purple-600" /> 2. AI Triage & Duplicate Detection
            </span>
            <span className="text-slate-300">→</span>
            <span className="flex items-center gap-2 font-semibold text-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 3. Office Resolves
            </span>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 px-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Civic Grievance Portal • Built for Citizens & Municipal Departments
      </footer>
    </div>
  );
}


