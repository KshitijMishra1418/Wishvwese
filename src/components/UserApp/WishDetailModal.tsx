import React, { useState } from "react";
import { useWishVerse } from "../../context/WishVerseContext";
import { WishItem, WishOffer } from "../../types";
import confetti from "canvas-confetti";
import {
  Sparkles,
  X,
  CheckCircle,
  Clock,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Star,
  Award,
  IndianRupee,
  Phone,
  Send,
  Zap,
} from "lucide-react";

interface WishDetailModalProps {
  wish: WishItem | null;
  onClose: () => void;
}

export const WishDetailModal: React.FC<WishDetailModalProps> = ({ wish, onClose }) => {
  const { acceptOffer, chats, sendChatMessage, role } = useWishVerse();
  const [activeTab, setActiveTab] = useState<"offers" | "chat">("offers");
  const [chatText, setChatText] = useState("");

  if (!wish) return null;

  const wishChats = chats.filter((c) => c.wishId === wish.id);

  const handleAccept = (offerId: string) => {
    acceptOffer(wish.id, offerId);

    // Launch festive confetti burst
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#7C3AED", "#F59E0B", "#10B981", "#EC4899"],
    });
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    sendChatMessage(wish.id, chatText, "user");
    setChatText("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-purple-800/60 rounded-3xl shadow-2xl overflow-hidden text-white my-8">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-purple-950 via-slate-900 to-slate-900 border-b border-purple-800/40 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300 bg-purple-950 px-2 py-0.5 rounded border border-purple-800">
                {wish.category}
              </span>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                Status: {wish.status.replace("_", " ").toUpperCase()}
              </span>
            </div>
            <h2 className="text-xl font-black text-white mt-1">{wish.title}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-6">
          
          {/* Wish Meta */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
            <p className="text-xs text-slate-300 leading-relaxed">{wish.description}</p>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                {wish.location}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-indigo-400" />
                Needed by: <strong className="text-white">{wish.timeline}</strong>
              </span>
              <span className="font-mono font-bold text-emerald-400 text-sm">
                Target: {wish.budgetEstimate}
              </span>
            </div>

            {/* Photo / Voice Attachment if any */}
            {wish.photoUrl && (
              <div className="pt-2">
                <img src={wish.photoUrl} alt="Wish Attachment" className="max-h-48 rounded-xl border border-purple-800/40 object-cover" />
              </div>
            )}
          </div>

          {/* Concierge Task Breakdown if applicable */}
          {wish.conciergeTasks && wish.conciergeTasks.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-yellow-300" />
                WishVerse AI Concierge Sub-Service Breakdown
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {wish.conciergeTasks.map((task) => (
                  <div key={task.id} className="p-3 bg-slate-950 rounded-xl border border-purple-900/40 text-xs space-y-1">
                    <div className="flex items-center justify-between font-bold">
                      <span className="text-white">{task.categoryName}: {task.title}</span>
                      <span className="text-emerald-400 font-mono">~₹{task.estimatedPrice?.toLocaleString()}</span>
                    </div>
                    <p className="text-[11px] text-slate-400">{task.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tabs: Verified Seller Offers vs Live Chat */}
          <div className="flex items-center border-b border-slate-800 text-xs font-bold">
            <button
              onClick={() => setActiveTab("offers")}
              className={`pb-3 px-4 transition-all border-b-2 ${
                activeTab === "offers"
                  ? "border-purple-500 text-purple-300 font-black"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              Verified Seller Offers ({wish.offers.length})
            </button>

            <button
              onClick={() => setActiveTab("chat")}
              className={`pb-3 px-4 transition-all border-b-2 flex items-center gap-1.5 ${
                activeTab === "chat"
                  ? "border-purple-500 text-purple-300 font-black"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Direct Chat ({wishChats.length})</span>
            </button>
          </div>

          {/* TAB 1: Seller Offers */}
          {activeTab === "offers" && (
            <div className="space-y-3">
              {wish.offers.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs space-y-2 bg-slate-950/60 rounded-2xl border border-slate-800">
                  <Clock className="w-8 h-8 text-purple-400 mx-auto animate-pulse" />
                  <p className="font-bold text-white">AI Smart Matching in Progress...</p>
                  <p>Nearby verified vendors are reviewing your wish requirements. Offers will arrive shortly!</p>
                </div>
              ) : (
                wish.offers.map((offer) => {
                  const isAccepted = wish.acceptedOfferId === offer.id || offer.status === "accepted";

                  return (
                    <div
                      key={offer.id}
                      className={`p-4 rounded-2xl border transition-all space-y-3 ${
                        isAccepted
                          ? "bg-emerald-950/40 border-emerald-500/60 ring-2 ring-emerald-500/30"
                          : "bg-slate-950 border-slate-800 hover:border-purple-600/50"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-white text-sm">{offer.sellerName}</h4>
                            <span className="px-2 py-0.5 rounded-full bg-purple-900/60 border border-purple-700/60 text-purple-200 text-[10px] font-bold">
                              {offer.sellerBadge}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                            <span className="flex items-center gap-1 text-amber-400 font-bold">
                              <Star className="w-3.5 h-3.5 fill-amber-400" />
                              {offer.sellerRating}
                            </span>
                            <span>({offer.sellerReviewsCount} reviews)</span>
                            <span>• Delivery: <strong className="text-slate-200">{offer.deliveryTimeframe}</strong></span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-lg font-black text-emerald-400 font-mono">
                            ₹{offer.price.toLocaleString()}
                          </span>
                          <span className="block text-[10px] text-slate-400">WishVerse Best Price Match</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 italic bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                        "{offer.notes}"
                      </p>

                      {/* Action Button */}
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[10px] text-slate-400">
                          {offer.sellerPhone ? `Verified Contact: ${offer.sellerPhone}` : "Verified via WishVerse"}
                        </span>

                        {isAccepted ? (
                          <span className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5">
                            <CheckCircle className="w-4 h-4" />
                            OFFER ACCEPTED & ORDER PLACED
                          </span>
                        ) : (
                          <button
                            onClick={() => handleAccept(offer.id)}
                            className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center gap-1.5"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                            <span>ACCEPT OFFER & BOOK</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TAB 2: Direct Chat */}
          {activeTab === "chat" && (
            <div className="space-y-4">
              <div className="h-64 overflow-y-auto bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                {wishChats.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-xs text-slate-500">
                    No messages yet. Send a query to verified providers regarding your wish!
                  </div>
                ) : (
                  wishChats.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col max-w-[80%] ${
                        msg.senderRole === "user" ? "ml-auto items-end" : "mr-auto items-start"
                      }`}
                    >
                      <span className="text-[10px] text-slate-400 mb-0.5">{msg.senderName}</span>
                      <div
                        className={`p-3 rounded-2xl text-xs ${
                          msg.senderRole === "user"
                            ? "bg-purple-600 text-white rounded-br-none"
                            : "bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none"
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-slate-500 mt-0.5">{msg.timestamp}</span>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleSendChat} className="flex gap-2">
                <input
                  type="text"
                  value={chatText}
                  onChange={(e) => setChatText(e.target.value)}
                  placeholder="Ask vendor a question about time, customized items, or address..."
                  className="flex-1 bg-slate-950 border border-purple-900/60 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
