import React, { useState } from "react";
import { WishVerseProvider, useWishVerse } from "./context/WishVerseContext";
import { Navbar } from "./components/Navbar";
import { HomeDashboard } from "./components/UserApp/HomeDashboard";
import { MakeWishModal } from "./components/UserApp/MakeWishModal";
import { EmergencyModal } from "./components/UserApp/EmergencyModal";
import { WishDetailModal } from "./components/UserApp/WishDetailModal";
import { WishConciergeModal } from "./components/UserApp/WishConciergeModal";
import { UserProfileDrawer } from "./components/UserApp/UserProfileDrawer";
import { SellerDashboard } from "./components/SellerApp/SellerDashboard";
import { AdminDashboard } from "./components/AdminApp/AdminDashboard";
import { WishItem, WishCategory } from "./types";
import { Sparkles, Heart } from "lucide-react";

const AppContent: React.FC = () => {
  const { role, currentDeviceFrame } = useWishVerse();

  // Navigation & Modal States
  const [activeTab, setActiveTab] = useState("home");
  const [isMakeWishOpen, setIsMakeWishOpen] = useState(false);
  const [initialMakeWishCat, setInitialMakeWishCat] = useState<WishCategory | undefined>();
  const [initialMakeWishText, setInitialMakeWishText] = useState<string>("");

  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [selectedWish, setSelectedWish] = useState<WishItem | null>(null);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleOpenMakeWish = (cat?: WishCategory, text?: string) => {
    setInitialMakeWishCat(cat);
    setInitialMakeWishText(text || "");
    setIsMakeWishOpen(true);
  };

  const handleSelectPresetFromConcierge = (wishText: string) => {
    handleOpenMakeWish(undefined, wishText);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-purple-600 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        onOpenMakeWish={() => handleOpenMakeWish()}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Container or Simulated Mobile Device Wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {currentDeviceFrame ? (
          <div className="max-w-md mx-auto my-4 bg-slate-900 rounded-[48px] p-4 border-[12px] border-slate-800 shadow-2xl relative ring-1 ring-purple-500/30 overflow-hidden">
            {/* Phone Speaker Notch */}
            <div className="w-32 h-4 bg-slate-800 rounded-b-2xl mx-auto mb-4" />

            <div className="max-h-[750px] overflow-y-auto pr-1">
              {role === "user" && (
                <HomeDashboard
                  onOpenMakeWish={handleOpenMakeWish}
                  onOpenEmergency={() => setIsEmergencyOpen(true)}
                  onSelectWish={(w) => setSelectedWish(w)}
                  onOpenConciergeChat={() => setIsConciergeOpen(true)}
                />
              )}
              {role === "seller" && <SellerDashboard />}
              {role === "admin" && <AdminDashboard />}
            </div>
          </div>
        ) : (
          <>
            {role === "user" && (
              <HomeDashboard
                onOpenMakeWish={handleOpenMakeWish}
                onOpenEmergency={() => setIsEmergencyOpen(true)}
                onSelectWish={(w) => setSelectedWish(w)}
                onOpenConciergeChat={() => setIsConciergeOpen(true)}
              />
            )}
            {role === "seller" && <SellerDashboard />}
            {role === "admin" && <AdminDashboard />}
          </>
        )}

      </main>

      {/* Footer Blueprint */}
      <footer className="border-t border-purple-900/40 bg-slate-950 py-8 text-center text-xs text-slate-400 space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-yellow-300" />
          <span className="font-extrabold text-white text-sm tracking-tight">WISHVERSE VERSION 1.0</span>
        </div>

        <p className="font-mono font-bold text-yellow-300 tracking-wider uppercase">
          "BAS WISH KARO, BAAKI WISHVERSE KAREGA."
        </p>

        <p className="text-slate-500 text-[11px] pt-1">
          Design & Concept by <strong className="text-purple-300">Mohd Talib Siddiqui</strong> • © 2026 All Rights Reserved
        </p>
      </footer>

      {/* Modals & Drawers */}
      <MakeWishModal
        isOpen={isMakeWishOpen}
        onClose={() => setIsMakeWishOpen(false)}
        initialCategory={initialMakeWishCat}
        initialText={initialMakeWishText}
      />

      <EmergencyModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
      />

      <WishDetailModal
        wish={selectedWish}
        onClose={() => setSelectedWish(null)}
      />

      <WishConciergeModal
        isOpen={isConciergeOpen}
        onClose={() => setIsConciergeOpen(false)}
        onSelectPresetWish={handleSelectPresetFromConcierge}
      />

      <UserProfileDrawer
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

    </div>
  );
};

export default function App() {
  return (
    <WishVerseProvider>
      <AppContent />
    </WishVerseProvider>
  );
}
