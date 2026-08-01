import React, { useState } from "react";
import { useWishVerse } from "../../context/WishVerseContext";
import { WishItem, SellerProfile } from "../../types";
import {
  Store,
  CheckCircle2,
  Clock,
  Send,
  Award,
  IndianRupee,
  Star,
  MapPin,
  TrendingUp,
  Filter,
  PlusCircle,
  X,
  Sparkles,
  Phone,
  Building,
} from "lucide-react";

export const SellerDashboard: React.FC = () => {
  const { wishes, sellers, submitSellerOffer, orders, registerSeller } = useWishVerse();
  const [currentSeller, setCurrentSeller] = useState<SellerProfile>(sellers[0]);
  const [selectedWishForOffer, setSelectedWishForOffer] = useState<WishItem | null>(null);

  // Form state for offer
  const [offerPrice, setOfferPrice] = useState<number>(500);
  const [deliveryTimeframe, setDeliveryTimeframe] = useState<string>("1 hour");
  const [notes, setNotes] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Seller registration modal state
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [regName, setRegName] = useState("");
  const [regBusiness, setRegBusiness] = useState("");
  const [regCategory, setRegCategory] = useState("Services");
  const [regPhone, setRegPhone] = useState("");

  const handleSendOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWishForOffer) return;

    submitSellerOffer(
      selectedWishForOffer.id,
      currentSeller.id,
      offerPrice,
      deliveryTimeframe,
      notes
    );

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setSelectedWishForOffer(null);
      setNotes("");
    }, 1500);
  };

  const handleRegisterNewSeller = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regBusiness) return;

    const newS = registerSeller({
      name: regName,
      businessName: regBusiness,
      category: regCategory as any,
      phone: regPhone || "+91 98000 11223",
      email: `${regName.toLowerCase().replace(/\s/g, ".")}@wishverse.com`,
      badge: "Verified Business ✅",
      rating: 5.0,
      reviewsCount: 1,
      location: "New Delhi Central",
      bio: "Verified local provider on WishVerse",
    });

    setCurrentSeller(newS);
    setIsRegisterOpen(false);
  };

  return (
    <div id="seller-dashboard" className="space-y-8 pb-12 text-white">
      
      {/* Seller Header & Switcher */}
      <div className="bg-slate-900/90 border border-purple-800/60 rounded-3xl p-6 shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/30 border border-purple-500/50 flex items-center justify-center text-yellow-300">
              <Store className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-white">{currentSeller.businessName}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold">
                  {currentSeller.badge}
                </span>
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                <span>Owner: {currentSeller.name}</span>
                <span>• Category: <strong className="text-purple-300">{currentSeller.category}</strong></span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={currentSeller.id}
              onChange={(e) => {
                const s = sellers.find((x) => x.id === e.target.value);
                if (s) setCurrentSeller(s);
              }}
              className="bg-slate-950 border border-purple-800 rounded-xl px-3 py-2 text-xs text-white"
            >
              {sellers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.businessName} ({s.category})
                </option>
              ))}
            </select>

            <button
              onClick={() => setIsRegisterOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all flex items-center gap-1"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Register Seller</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Total Earnings</span>
            <p className="text-lg font-black text-emerald-400 font-mono mt-0.5">
              ₹{currentSeller.totalEarnings.toLocaleString()}
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Completed Orders</span>
            <p className="text-lg font-black text-white font-mono mt-0.5">
              {currentSeller.completedOrders}
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Seller Rating</span>
            <p className="text-lg font-black text-amber-400 font-mono mt-0.5 flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400" />
              {currentSeller.rating} ({currentSeller.reviewsCount})
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Active Wish Feed</span>
            <p className="text-lg font-black text-purple-400 font-mono mt-0.5">
              {wishes.length} Wishes
            </p>
          </div>
        </div>
      </div>

      {/* Live Wish Feed for Sellers */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              <span>Live Wish Feed ({wishes.length})</span>
            </h2>
            <p className="text-xs text-slate-400">
              User demands seeking competitive offers. Click "Send Offer" to submit your bid.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {wishes.map((wish) => (
            <div
              key={wish.id}
              className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3 shadow-xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-purple-300 bg-purple-950 px-2 py-0.5 rounded border border-purple-800">
                    {wish.category}
                  </span>
                  <h3 className="font-bold text-white text-base mt-1">{wish.title}</h3>
                </div>

                <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-800">
                  Target: {wish.budgetEstimate}
                </span>
              </div>

              <p className="text-xs text-slate-300">{wish.description}</p>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-purple-400" />
                  {wish.location}
                </span>

                <button
                  onClick={() => {
                    setSelectedWishForOffer(wish);
                    setOfferPrice(wish.numericBudget || 500);
                  }}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs shadow-md shadow-purple-600/30 transition-all flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Offer</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Send Offer Modal / Drawer */}
      {selectedWishForOffer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-slate-900 border border-purple-800/60 rounded-3xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-purple-900/40 pb-3">
              <h3 className="font-extrabold text-white text-base">
                Send Offer as "{currentSeller.businessName}"
              </h3>
              <button
                onClick={() => setSelectedWishForOffer(null)}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
              <span className="text-slate-400">Target Wish:</span>
              <p className="font-bold text-white">{selectedWishForOffer.title}</p>
              <span className="text-emerald-400 font-mono">User Budget Target: {selectedWishForOffer.budgetEstimate}</span>
            </div>

            {isSubmitted ? (
              <div className="p-6 text-center text-emerald-400 font-bold text-sm bg-emerald-950/40 rounded-2xl border border-emerald-500/40 animate-pulse">
                ✓ Your Offer Has Been Submitted directly to the User!
              </div>
            ) : (
              <form onSubmit={handleSendOffer} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Your Offered Price (INR ₹)</label>
                  <input
                    type="number"
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono font-bold"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Guaranteed Delivery / Turnaround Time</label>
                  <input
                    type="text"
                    value={deliveryTimeframe}
                    onChange={(e) => setDeliveryTimeframe(e.target.value)}
                    placeholder="e.g. 45 mins, 1 day"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Proposal Note / Special Inclusions</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Freshly prepared, free doorstep delivery, 100% satisfaction guarantee..."
                    rows={3}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>SUBMIT OFFER TO USER</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Register Seller Modal */}
      {isRegisterOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-slate-900 border border-purple-800/60 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-purple-900/40 pb-3">
              <h3 className="font-extrabold text-white text-base">Register Seller Profile</h3>
              <button
                onClick={() => setIsRegisterOpen(false)}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleRegisterNewSeller} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-300 mb-1">Your Full Name</label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Business Name</label>
                <input
                  type="text"
                  value={regBusiness}
                  onChange={(e) => setRegBusiness(e.target.value)}
                  placeholder="e.g. Rahul Caterers & Decorators"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Primary Category</label>
                <select
                  value={regCategory}
                  onChange={(e) => setRegCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                >
                  {["Services", "Food", "Grocery", "Medicine", "Taxi", "Events", "Repairs"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="+91 98765 00000"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs shadow-lg shadow-purple-600/30 transition-all mt-2"
              >
                COMPLETE REGISTRATION & GET VERIFIED
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
