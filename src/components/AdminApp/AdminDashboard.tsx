import React, { useState } from "react";
import { useWishVerse } from "../../context/WishVerseContext";
import {
  ShieldCheck,
  TrendingUp,
  Users,
  Store,
  ShieldAlert,
  IndianRupee,
  Percent,
  CheckCircle2,
  XCircle,
  Eye,
  Activity,
  AlertTriangle,
} from "lucide-react";

export const AdminDashboard: React.FC = () => {
  const { adminMetrics, sellers, verifySeller, wishes, orders } = useWishVerse();
  const [commissionRate, setCommissionRate] = useState<number>(5.0); // 5% platform fee

  return (
    <div id="admin-dashboard" className="space-y-8 pb-12 text-white">
      
      {/* Header */}
      <div className="bg-slate-900 border border-purple-800/60 rounded-3xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/30 border border-purple-500/50 flex items-center justify-center text-yellow-300">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-white">WishVerse Admin Operations Panel</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-900 text-purple-200 border border-purple-700 text-[10px] font-bold">
                  SUPER ADMIN
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Real-time platform oversight, seller verification, commission management & fraud monitoring.
              </p>
            </div>
          </div>
        </div>

        {/* Executive KPI Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-2">
          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Total Wishes</span>
            <p className="text-lg font-black text-white font-mono">{adminMetrics.totalWishesCount}</p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Active Sellers</span>
            <p className="text-lg font-black text-purple-400 font-mono">{sellers.length}</p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Match Rate</span>
            <p className="text-lg font-black text-emerald-400 font-mono">{adminMetrics.matchedRatePercentage}%</p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Gross Volume</span>
            <p className="text-lg font-black text-white font-mono">₹{(adminMetrics.totalVolumeINR / 100000).toFixed(1)}L</p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Commission ({commissionRate}%)</span>
            <p className="text-lg font-black text-yellow-300 font-mono">
              ₹{Math.round(adminMetrics.totalVolumeINR * (commissionRate / 100)).toLocaleString()}
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Emergency Alerts</span>
            <p className="text-lg font-black text-rose-400 font-mono">{adminMetrics.emergencyAlertsTriggered}</p>
          </div>
        </div>
      </div>

      {/* Seller Verification Approval Workflow */}
      <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Store className="w-5 h-5 text-purple-400" />
              <span>Seller Verification & Compliance</span>
            </h2>
            <p className="text-xs text-slate-400">Verify seller credentials to maintain Trust & Safety.</p>
          </div>
        </div>

        <div className="space-y-3">
          {sellers.map((seller) => (
            <div
              key={seller.id}
              className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white text-sm">{seller.businessName}</h3>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      seller.verified
                        ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                        : "bg-amber-950 text-amber-300 border border-amber-800"
                    }`}
                  >
                    {seller.badge}
                  </span>
                </div>
                <p className="text-slate-400 mt-0.5">
                  Contact: {seller.phone} • Category: <strong className="text-purple-300">{seller.category}</strong> • Rating: {seller.rating}⭐
                </p>
              </div>

              <div className="flex items-center gap-2">
                {seller.verified ? (
                  <button
                    onClick={() => verifySeller(seller.id, false)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 text-xs font-bold transition-all"
                  >
                    Revoke Verification
                  </button>
                ) : (
                  <button
                    onClick={() => verifySeller(seller.id, true)}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-md shadow-emerald-600/30 transition-all flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>VERIFY SELLER</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Commission Management & Platform Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Percent className="w-4 h-4 text-yellow-300" />
            <span>Commission Fee Structure</span>
          </h3>
          <p className="text-xs text-slate-400">
            Set default platform commission charged on completed order settlements.
          </p>

          <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-300">Platform Commission Rate:</span>
              <span className="font-mono font-black text-yellow-300 text-base">{commissionRate}%</span>
            </div>

            <input
              type="range"
              min={2}
              max={15}
              step={0.5}
              value={commissionRate}
              onChange={(e) => setCommissionRate(Number(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />

            <p className="text-[11px] text-slate-400">
              Estimated Monthly Commission Earnings:{" "}
              <strong className="text-emerald-400 font-mono">
                ₹{Math.round(adminMetrics.totalVolumeINR * (commissionRate / 100)).toLocaleString()}
              </strong>
            </p>
          </div>
        </div>

        {/* Fraud Monitoring & Security Alerts */}
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Fraud Monitoring & Risk Controls</span>
          </h3>
          <p className="text-xs text-slate-400">
            Automated trust scanner checking escrow hold status and price anomalies.
          </p>

          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/50 flex items-center justify-between">
              <span className="text-emerald-300 font-bold">100% Escrow Protection Active</span>
              <span className="text-emerald-400 font-mono">OK ✓</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-slate-300">
              <span>Suspicious Price Discrepancy Alerts</span>
              <span className="text-slate-400">0 Flagged</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
