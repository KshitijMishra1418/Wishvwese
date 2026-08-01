import React, { useState } from "react";
import { useWishVerse } from "../../context/WishVerseContext";
import {
  User,
  Wallet,
  X,
  CreditCard,
  Plus,
  Globe,
  Users,
  ShieldCheck,
  History,
  Award,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

interface UserProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UserProfileDrawer: React.FC<UserProfileDrawerProps> = ({ isOpen, onClose }) => {
  const { user, updateUserProfile, walletTransactions, addWalletMoney, orders, wishes } = useWishVerse();
  const [addAmount, setAddAmount] = useState<number>(1000);
  const [isAddingMoney, setIsAddingMoney] = useState(false);
  const [showAddSuccess, setShowAddSuccess] = useState(false);

  if (!isOpen) return null;

  const handleAddFunds = () => {
    setIsAddingMoney(true);
    setTimeout(() => {
      addWalletMoney(addAmount);
      setIsAddingMoney(false);
      setShowAddSuccess(true);
      setTimeout(() => setShowAddSuccess(false), 2000);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-sm">
      <div className="w-full max-w-md bg-slate-900 border-l border-purple-800/60 h-full overflow-y-auto text-white p-6 space-y-6 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-purple-900/40 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-base text-white shadow-lg ring-2 ring-purple-500/40">
              TS
            </div>
            <div>
              <h2 className="font-extrabold text-base text-white">{user.name}</h2>
              <p className="text-xs text-purple-300 font-mono">{user.email}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Founder Credit Blueprint Badge */}
        <div className="bg-purple-950/60 p-3.5 rounded-2xl border border-purple-800/60 flex items-center justify-between text-xs">
          <div className="space-y-0.5">
            <span className="text-[10px] uppercase font-extrabold tracking-wider text-yellow-300">
              OFFICIAL PRODUCT BLUEPRINT v1.0
            </span>
            <p className="font-medium text-purple-200">Design & Concept by Mohd Talib Siddiqui</p>
          </div>
          <Sparkles className="w-5 h-5 text-yellow-300" />
        </div>

        {/* WishVerse Wallet Card */}
        <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 p-5 rounded-3xl border border-purple-700/60 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-yellow-300" />
              <span className="text-xs font-bold uppercase tracking-wider text-purple-200">
                WishVerse Wallet
              </span>
            </div>
            <span className="text-xs font-bold text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800">
              {user.rewardsPoints} Rewards Pts
            </span>
          </div>

          <div>
            <span className="text-3xl font-black text-white font-mono">
              ₹{user.walletBalance.toLocaleString()}
            </span>
            <span className="block text-[11px] text-purple-300/80 mt-1">
              Instant 1-Click Payment for Matched Seller Offers
            </span>
          </div>

          {/* Quick Add Funds */}
          <div className="pt-2 space-y-2 border-t border-purple-800/60">
            <span className="text-xs font-bold text-slate-300">Quick Add Funds via UPI / Card</span>
            
            <div className="flex items-center gap-2">
              {[500, 1000, 2000, 5000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setAddAmount(amt)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    addAmount === amt
                      ? "bg-purple-600 border-purple-400 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  +₹{amt}
                </button>
              ))}
            </div>

            <button
              onClick={handleAddFunds}
              disabled={isAddingMoney}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>{isAddingMoney ? "Processing UPI..." : `ADD ₹${addAmount} TO WALLET`}</span>
            </button>

            {showAddSuccess && (
              <p className="text-xs text-emerald-400 font-bold text-center flex items-center justify-center gap-1 animate-pulse">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Wallet Loaded Successfully!
              </p>
            )}
          </div>
        </div>

        {/* Global Settings & Modes */}
        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Preferences & Family Mode
          </h3>

          {/* Family Mode Toggle */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-400" />
              <div>
                <span className="font-bold text-white">Family Mode</span>
                <p className="text-[10px] text-slate-400">Share wishes with family members</p>
              </div>
            </div>

            <button
              onClick={() => updateUserProfile({ familyMode: !user.familyMode })}
              className={`w-11 h-6 rounded-full transition-colors relative ${
                user.familyMode ? "bg-purple-600" : "bg-slate-800"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                  user.familyMode ? "right-1" : "left-1"
                }`}
              />
            </button>
          </div>

          {/* Global Language */}
          <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-purple-400" />
              <span className="font-bold text-white">Language</span>
            </div>

            <select
              value={user.language}
              onChange={(e) => updateUserProfile({ language: e.target.value as any })}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white"
            >
              <option value="Hinglish">Hinglish</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          {/* Multi-Currency */}
          <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              <span className="font-bold text-white">Multi-Currency</span>
            </div>

            <select
              value={user.currency}
              onChange={(e) => updateUserProfile({ currency: e.target.value as any })}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
            </select>
          </div>
        </div>

        {/* Wallet Transactions History */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <History className="w-4 h-4 text-purple-400" />
            Wallet Activity
          </h3>

          <div className="space-y-2 max-h-48 overflow-y-auto">
            {walletTransactions.map((tx) => (
              <div key={tx.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-white">{tx.title}</p>
                  <span className="text-[10px] text-slate-400">{tx.timestamp}</span>
                </div>
                <span
                  className={`font-mono font-bold ${
                    tx.type === "credit" ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {tx.type === "credit" ? "+" : "-"}₹{tx.amount}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
