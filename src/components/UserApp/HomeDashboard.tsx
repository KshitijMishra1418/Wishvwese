import React, { useState } from "react";
import { useWishVerse } from "../../context/WishVerseContext";
import { WishCategory, WishItem } from "../../types";
import {
  Sparkles,
  Zap,
  ShieldAlert,
  Flame,
  ArrowRight,
  Clock,
  CheckCircle2,
  Tag,
  MapPin,
  ChevronRight,
  ShoppingBag,
  Wrench,
  Utensils,
  ShoppingBasket,
  Pill,
  Car,
  Building,
  Briefcase,
  UserCheck,
  Key,
  GraduationCap,
  Compass,
  PartyPopper,
  Hammer,
  MessageSquare,
  Gift,
} from "lucide-react";

interface HomeDashboardProps {
  onOpenMakeWish: (initialCategory?: WishCategory, initialText?: string) => void;
  onOpenEmergency: () => void;
  onSelectWish: (wish: WishItem) => void;
  onOpenConciergeChat: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  onOpenMakeWish,
  onOpenEmergency,
  onSelectWish,
  onOpenConciergeChat,
}) => {
  const { wishes, activeWishFilter, setActiveWishFilter, user } = useWishVerse();
  const [challengeText, setChallengeText] = useState("");

  const categoriesList: { name: WishCategory; icon: React.FC<{ className?: string }>; color: string }[] = [
    { name: "Products", icon: ShoppingBag, color: "from-blue-500 to-indigo-600" },
    { name: "Services", icon: Wrench, color: "from-purple-500 to-violet-600" },
    { name: "Food", icon: Utensils, color: "from-amber-500 to-orange-600" },
    { name: "Grocery", icon: ShoppingBasket, color: "from-emerald-500 to-teal-600" },
    { name: "Medicine", icon: Pill, color: "from-rose-500 to-pink-600" },
    { name: "Taxi", icon: Car, color: "from-yellow-500 to-amber-600" },
    { name: "Hotels", icon: Building, color: "from-cyan-500 to-blue-600" },
    { name: "Jobs", icon: Briefcase, color: "from-slate-600 to-slate-800" },
    { name: "Freelancers", icon: UserCheck, color: "from-indigo-500 to-purple-600" },
    { name: "Rentals", icon: Key, color: "from-fuchsia-500 to-pink-600" },
    { name: "Education", icon: GraduationCap, color: "from-sky-500 to-indigo-600" },
    { name: "Travel", icon: Compass, color: "from-teal-500 to-emerald-600" },
    { name: "Events", icon: PartyPopper, color: "from-pink-500 to-rose-600" },
    { name: "Repairs", icon: Hammer, color: "from-orange-500 to-red-600" },
  ];

  const filteredWishes = wishes.filter(
    (w) => activeWishFilter === "All" || w.category === activeWishFilter
  );

  const handleStartChallenge = (text: string) => {
    onOpenMakeWish(undefined, text);
  };

  return (
    <div id="home-dashboard" className="space-y-8 pb-12">
      
      {/* Hero Centerpiece Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-purple-950/80 to-slate-950 p-6 sm:p-10 border border-purple-800/40 shadow-2xl text-center">
        {/* Ambient Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/20 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-64 h-64 bg-indigo-500/10 blur-2xl rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-900/60 border border-purple-700/60 text-purple-200 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" />
            <span>AI-POWERED WISH-BASED PLATFORM</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Don't Search. <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent">Just Wish.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto font-medium">
            Express any requirement—from 2-hour cake deliveries to full wedding event packages. AI handles matching with top verified sellers.
          </p>

          {/* Core Center Button: MAKE A WISH */}
          <div className="pt-2 pb-4">
            <button
              id="center-make-a-wish-btn"
              onClick={() => onOpenMakeWish()}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-black text-lg sm:text-xl shadow-2xl shadow-purple-600/50 hover:shadow-purple-500/80 hover:scale-105 active:scale-95 transition-all duration-300 ring-4 ring-purple-400/30"
            >
              <Sparkles className="w-6 h-6 text-yellow-300 group-hover:rotate-12 transition-transform" />
              <span>✨ MAKE A WISH ✨</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Tagline Footer */}
          <div className="pt-2 border-t border-purple-800/30">
            <p className="text-xs sm:text-sm font-bold text-yellow-300 tracking-wider uppercase font-mono">
              "BAS WISH KARO, BAAKI WISHVERSE KAREGA."
            </p>
          </div>

          {/* Workflow Flow Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-400 font-medium">
            <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-200">1. User Wish</span>
            <span className="text-purple-400">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-purple-900/60 border border-purple-700/60 text-purple-200">2. AI Understanding</span>
            <span className="text-purple-400">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-indigo-900/60 border border-indigo-700/60 text-indigo-200">3. Smart Matching</span>
            <span className="text-purple-400">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-emerald-300">4. Multiple Offers</span>
            <span className="text-purple-400">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-yellow-300">5. Order Completed</span>
          </div>

        </div>
      </section>

      {/* ⚡ Instant Wish Challenge Banner */}
      <section id="instant-challenge-banner" className="bg-gradient-to-r from-amber-950/80 via-purple-950 to-slate-900 rounded-2xl p-5 border border-amber-500/40 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Zap className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-base">INSTANT WISH CHALLENGE</h3>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                  VIRAL FEATURE ⚡
                </span>
              </div>
              <p className="text-xs text-amber-200/80">
                Post a time-bound, budget-bound wish and let nearby sellers compete live!
              </p>
            </div>
          </div>

          <button
            onClick={onOpenConciergeChat}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-900/80 hover:bg-purple-800 text-purple-200 border border-purple-700/50 text-xs font-semibold"
          >
            <MessageSquare className="w-3.5 h-3.5 text-purple-300" />
            <span>AI Concierge Assistant</span>
          </button>
        </div>

        {/* Example Presets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div
            onClick={() => handleStartChallenge("Mujhe 2 ghante me ₹300 me cake chahiye")}
            className="group cursor-pointer bg-slate-900/90 hover:bg-slate-800/90 p-3 rounded-xl border border-amber-500/30 flex items-center justify-between transition-all"
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-amber-300">Cake Challenge Example:</span>
              <p className="text-xs text-slate-200 italic">"Mujhe 2 ghante me ₹300 me cake chahiye"</p>
            </div>
            <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
          </div>

          <div
            onClick={() => handleStartChallenge("Meri shaadi hai - Complete Wedding Service Package")}
            className="group cursor-pointer bg-slate-900/90 hover:bg-slate-800/90 p-3 rounded-xl border border-purple-500/30 flex items-center justify-between transition-all"
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-300">Concierge Event Example:</span>
              <p className="text-xs text-slate-200 italic">"Meri shaadi hai (Wedding Services)"</p>
            </div>
            <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </section>

      {/* 🚨 Dedicated Emergency Button Bar */}
      <section className="bg-red-950/40 border border-red-800/40 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center ring-4 ring-red-600/30 animate-pulse">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-red-200 text-sm">Emergency Mode Assistance</h4>
            <p className="text-xs text-red-300/80">1-Tap Urgent Ambulances, Doctors, Police, Plumbers, Locksmiths & Mechanics.</p>
          </div>
        </div>

        <button
          id="home-emergency-btn"
          onClick={onOpenEmergency}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold tracking-wide shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2"
        >
          <Flame className="w-4 h-4 text-yellow-300" />
          <span>OPEN EMERGENCY MODE</span>
        </button>
      </section>

      {/* Wish Categories Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Tag className="w-5 h-5 text-purple-400" />
              <span>Wish Categories</span>
            </h2>
            <p className="text-xs text-slate-400">Select any category to browse active wishes or create a targeted request.</p>
          </div>

          {activeWishFilter !== "All" && (
            <button
              onClick={() => setActiveWishFilter("All")}
              className="text-xs text-purple-400 hover:text-purple-300 font-medium"
            >
              Clear Filter ({activeWishFilter})
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {categoriesList.map((cat) => {
            const IconComp = cat.icon;
            const isSelected = activeWishFilter === cat.name;

            return (
              <button
                key={cat.name}
                onClick={() => {
                  if (isSelected) setActiveWishFilter("All");
                  else setActiveWishFilter(cat.name);
                }}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all text-center space-y-2 group ${
                  isSelected
                    ? "bg-purple-900/80 border-purple-500 shadow-lg shadow-purple-600/30 ring-2 ring-purple-400"
                    : "bg-slate-900/80 hover:bg-slate-800/80 border-slate-800 text-slate-300"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${cat.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}
                >
                  <IconComp className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Live Wish Stream */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-400" />
              <span>Live Wish Feed ({filteredWishes.length})</span>
            </h2>
            <p className="text-xs text-slate-400">Real-time user wishes receiving verified provider offers.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredWishes.map((wish) => {
            const pendingOffersCount = wish.offers.length;

            return (
              <div
                key={wish.id}
                onClick={() => onSelectWish(wish)}
                className="group cursor-pointer bg-slate-900/90 hover:bg-slate-800/90 p-5 rounded-2xl border border-slate-800 hover:border-purple-600/60 transition-all shadow-xl space-y-3 relative overflow-hidden"
              >
                {/* Emergency / Challenge Banner Header */}
                {wish.isEmergency && (
                  <div className="bg-red-600/20 text-red-300 border border-red-500/30 px-3 py-1 rounded-lg text-[11px] font-bold flex items-center justify-between">
                    <span>🚨 EMERGENCY ASSISTANCE REQUEST</span>
                    <span>100% PRIORITY</span>
                  </div>
                )}

                {wish.isInstantChallenge && (
                  <div className="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-lg text-[11px] font-bold flex items-center justify-between">
                    <span>⚡ INSTANT WISH CHALLENGE</span>
                    <span>{wish.expiresAt || "Active"}</span>
                  </div>
                )}

                {wish.isConciergeEvent && (
                  <div className="bg-purple-500/20 text-purple-300 border border-purple-500/30 px-3 py-1 rounded-lg text-[11px] font-bold flex items-center justify-between">
                    <span>✨ WISHVERSE AI CONCIERGE EVENT</span>
                    <span>Multi-Service Breakdown</span>
                  </div>
                )}

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 bg-purple-950 px-2 py-0.5 rounded border border-purple-800">
                      {wish.category}
                    </span>
                    <h3 className="font-bold text-white text-base mt-1.5 group-hover:text-purple-300 transition-colors">
                      {wish.title}
                    </h3>
                  </div>

                  <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-800/50">
                    {wish.budgetEstimate}
                  </span>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2">{wish.description}</p>

                {/* Subtasks pills if Concierge */}
                {wish.conciergeTasks && wish.conciergeTasks.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {wish.conciergeTasks.map((t) => (
                      <span key={t.id} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                        ✓ {t.categoryName}
                      </span>
                    ))}
                  </div>
                )}

                {/* Footer details */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-purple-400" />
                      {wish.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                      {wish.timeline}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-purple-300 font-semibold bg-purple-950/80 px-2.5 py-1 rounded-lg border border-purple-800">
                    <Gift className="w-3.5 h-3.5 text-yellow-300" />
                    <span>{pendingOffersCount} Offers</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
