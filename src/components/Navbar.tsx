import React from "react";
import { useWishVerse } from "../context/WishVerseContext";
import {
  Sparkles,
  Wallet,
  ShieldAlert,
  Smartphone,
  User,
  Store,
  ShieldCheck,
  Zap,
} from "lucide-react";

interface NavbarProps {
  onOpenMakeWish: () => void;
  onOpenEmergency: () => void;
  onOpenProfile: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMakeWish,
  onOpenEmergency,
  onOpenProfile,
  activeTab,
  setActiveTab,
}) => {
  const { role, setRole, user, currentDeviceFrame, toggleDeviceFrame } = useWishVerse();

  return (
    <header id="wishverse-navbar" className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-purple-900/40 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("home")}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-700 via-indigo-600 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-purple-600/30 ring-1 ring-white/20">
              <Sparkles className="w-6 h-6 text-yellow-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-purple-100 to-purple-300 bg-clip-text text-transparent">
                  WISHVERSE
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-900/60 text-purple-300 border border-purple-700/50">
                  v1.0
                </span>
              </div>
              <p className="text-[10px] text-purple-300/80 font-medium hidden sm:block">
                "BAS WISH KARO, BAAKI WISHVERSE KAREGA."
              </p>
            </div>
          </div>

          {/* Role Switcher Tabs */}
          <div className="hidden md:flex items-center bg-slate-900/80 p-1 rounded-xl border border-purple-900/50 text-xs">
            <button
              id="role-btn-user"
              onClick={() => {
                setRole("user");
                setActiveTab("home");
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all font-medium ${
                role === "user"
                  ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>User App</span>
            </button>

            <button
              id="role-btn-seller"
              onClick={() => {
                setRole("seller");
                setActiveTab("seller-feed");
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all font-medium ${
                role === "seller"
                  ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>Seller App</span>
            </button>

            <button
              id="role-btn-admin"
              onClick={() => {
                setRole("admin");
                setActiveTab("admin-dashboard");
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all font-medium ${
                role === "admin"
                  ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Panel</span>
            </button>
          </div>

          {/* Quick Actions & Wallet */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Emergency Mode Quick Trigger */}
            <button
              id="emergency-quick-trigger"
              onClick={onOpenEmergency}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-600/30 transition-all ring-2 ring-red-400/30 animate-pulse"
              title="Dedicated Emergency Services"
            >
              <ShieldAlert className="w-4 h-4 text-white" />
              <span className="hidden sm:inline">Emergency</span>
            </button>

            {/* Wallet Quick Button */}
            {role === "user" && (
              <button
                id="user-wallet-btn"
                onClick={onOpenProfile}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-purple-950/80 hover:bg-purple-900/80 border border-purple-800/60 text-purple-200 text-xs font-semibold transition-all"
              >
                <Wallet className="w-3.5 h-3.5 text-yellow-400" />
                <span>₹{user.walletBalance.toLocaleString()}</span>
              </button>
            )}

            {/* Device View Frame Toggle */}
            <button
              id="toggle-device-frame"
              onClick={toggleDeviceFrame}
              className={`p-2 rounded-xl border text-xs transition-all ${
                currentDeviceFrame
                  ? "bg-purple-600 border-purple-400 text-white shadow-md"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
              title={currentDeviceFrame ? "Switch to Desktop View" : "Simulate Mobile Frame View"}
            >
              <Smartphone className="w-4 h-4" />
            </button>

            {/* Profile Avatar */}
            <button
              id="user-profile-avatar"
              onClick={onOpenProfile}
              className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 p-0.5 ring-2 ring-purple-500/40 hover:scale-105 transition-transform"
            >
              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center font-bold text-xs text-purple-200">
                TS
              </div>
            </button>
          </div>

        </div>

        {/* Mobile Sub-Role Navigation */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-purple-900/30 text-xs">
          <button
            onClick={() => {
              setRole("user");
              setActiveTab("home");
            }}
            className={`flex items-center gap-1 font-medium ${
              role === "user" ? "text-purple-400 font-bold" : "text-slate-400"
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>User</span>
          </button>

          <button
            onClick={() => {
              setRole("seller");
              setActiveTab("seller-feed");
            }}
            className={`flex items-center gap-1 font-medium ${
              role === "seller" ? "text-purple-400 font-bold" : "text-slate-400"
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            <span>Seller</span>
          </button>

          <button
            onClick={() => {
              setRole("admin");
              setActiveTab("admin-dashboard");
            }}
            className={`flex items-center gap-1 font-medium ${
              role === "admin" ? "text-purple-400 font-bold" : "text-slate-400"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>
        </div>

      </div>
    </header>
  );
};
