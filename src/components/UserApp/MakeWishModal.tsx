import React, { useState } from "react";
import { useWishVerse } from "../../context/WishVerseContext";
import { WishCategory } from "../../types";
import {
  Sparkles,
  X,
  Mic,
  MicOff,
  Image as ImageIcon,
  Zap,
  Tag,
  Clock,
  IndianRupee,
  MapPin,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface MakeWishModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: WishCategory;
  initialText?: string;
}

export const MakeWishModal: React.FC<MakeWishModalProps> = ({
  isOpen,
  onClose,
  initialCategory,
  initialText = "",
}) => {
  const { addWish } = useWishVerse();
  const [wishText, setWishText] = useState(initialText);
  const [selectedCategory, setSelectedCategory] = useState<WishCategory | "Auto">(
    initialCategory || "Auto"
  );
  const [isVoiceRecording, setIsVoiceRecording] = useState(false);
  const [voiceText, setVoiceText] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [aiPreviewData, setAiPreviewData] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  // Simulate Speech Recognition or voice toggle
  const toggleVoiceRecording = () => {
    if (!isVoiceRecording) {
      setIsVoiceRecording(true);
      setVoiceText("Listening... (Speak your wish)");
      // Simulate speech to text transcription
      setTimeout(() => {
        const transcript = "Mujhe kal sham 6 baje 20 logon ke liye Chinese dinner catering chahiye Gautam Nagar me.";
        setWishText((prev) => (prev ? prev + " " + transcript : transcript));
        setVoiceText("Transcribed: " + transcript);
        setIsVoiceRecording(false);
      }, 2500);
    } else {
      setIsVoiceRecording(false);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPhotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Run AI Parse Analysis Preview
  const handleAiAnalyze = async () => {
    if (!wishText.trim() && !photoUrl) return;
    setIsAiAnalyzing(true);
    try {
      const res = await fetch("/api/ai/parse-wish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wishText, photoDescription: photoUrl ? "Photo attached" : undefined }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) {
          setAiPreviewData(data.data);
          if (data.data.category) setSelectedCategory(data.data.category);
        }
      }
    } catch (e) {
      console.warn("AI parse error", e);
    } finally {
      setIsAiAnalyzing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishText.trim() && !photoUrl) return;

    setIsSubmitting(true);
    try {
      await addWish(wishText, photoUrl || undefined, voiceText || undefined);
      setWishText("");
      setPhotoUrl(null);
      setAiPreviewData(null);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-purple-800/60 rounded-3xl shadow-2xl overflow-hidden text-white my-8">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-purple-950 via-slate-900 to-slate-900 border-b border-purple-800/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600/30 border border-purple-500/50 flex items-center justify-center text-yellow-300">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Make a Wish ✨</h2>
              <p className="text-xs text-purple-200/80">"Bas wish karo, baaki WishVerse karega."</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-6">
          
          {/* Main Input Area */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Express Your Need / Zarurat
            </label>
            <div className="relative">
              <textarea
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder="e.g. 'Mujhe kal 300 Rs me 2 ghante me cake chahiye' OR 'Meri shaadi hai, South Delhi venue and catering package chahiye'..."
                rows={4}
                className="w-full bg-slate-950 border border-purple-900/60 rounded-2xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none"
                required
              />

              {/* Quick Input Actions: Voice & Photo */}
              <div className="absolute bottom-3 right-3 flex items-center gap-2">
                {/* Voice Wish Button */}
                <button
                  type="button"
                  onClick={toggleVoiceRecording}
                  className={`p-2 rounded-xl text-xs font-medium flex items-center gap-1 transition-all ${
                    isVoiceRecording
                      ? "bg-red-600 text-white animate-pulse"
                      : "bg-slate-800 hover:bg-slate-700 text-purple-300 border border-purple-800/40"
                  }`}
                  title="Voice Wish (Speech-to-text)"
                >
                  {isVoiceRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  <span className="hidden sm:inline">Voice Wish</span>
                </button>

                {/* Photo Wish Button */}
                <label className="p-2 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-indigo-800/40 cursor-pointer flex items-center gap-1 transition-all">
                  <ImageIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">Photo Wish</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {isVoiceRecording && (
              <p className="text-xs text-amber-300 font-mono animate-pulse flex items-center gap-1">
                <Mic className="w-3.5 h-3.5" />
                {voiceText}
              </p>
            )}

            {photoUrl && (
              <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-purple-500/50 mt-2">
                <img src={photoUrl} alt="Wish Attachment" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setPhotoUrl(null)}
                  className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          {/* AI Analysis Preview Button */}
          <div className="flex items-center justify-between bg-purple-950/40 border border-purple-900/60 p-3.5 rounded-2xl">
            <div className="flex items-center gap-2.5">
              <Zap className="w-5 h-5 text-yellow-300" />
              <div>
                <span className="text-xs font-bold text-purple-200">AI Wish Engine Auto-Understanding</span>
                <p className="text-[11px] text-slate-400">Generates category, budget, timeline & concierge task breakdown.</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAiAnalyze}
              disabled={isAiAnalyzing || (!wishText.trim() && !photoUrl)}
              className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all disabled:opacity-50 flex items-center gap-1.5"
            >
              {isAiAnalyzing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Analyze AI</span>
                </>
              )}
            </button>
          </div>

          {/* AI Preview Result Card */}
          {aiPreviewData && (
            <div className="bg-slate-950 p-4 rounded-2xl border border-purple-500/40 space-y-3">
              <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
                <span className="font-bold text-yellow-300 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  AI Understanding Result
                </span>
                <span className="text-purple-300 font-mono">{aiPreviewData.category}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-400">Title:</span>
                  <p className="font-bold text-white">{aiPreviewData.title}</p>
                </div>
                <div>
                  <span className="text-slate-400">Budget Target:</span>
                  <p className="font-bold text-emerald-400">{aiPreviewData.budgetEstimate}</p>
                </div>
                <div>
                  <span className="text-slate-400">Timeline:</span>
                  <p className="font-bold text-indigo-300">{aiPreviewData.timelineEstimate}</p>
                </div>
                <div>
                  <span className="text-slate-400">Emergency Flag:</span>
                  <p className="font-bold text-slate-200">{aiPreviewData.isEmergency ? "Yes 🚨" : "No"}</p>
                </div>
              </div>

              {aiPreviewData.conciergeBreakdown && aiPreviewData.conciergeBreakdown.length > 0 && (
                <div className="pt-2 border-t border-slate-800">
                  <span className="text-xs font-bold text-purple-300">Concierge Multi-Service Breakdown:</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {aiPreviewData.conciergeBreakdown.map((t: string, idx: number) => (
                      <span key={idx} className="text-[10px] bg-purple-900/60 text-purple-200 px-2 py-0.5 rounded border border-purple-700/60">
                        • {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Category Override */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-300">Category Tag</label>
            <div className="flex flex-wrap gap-2 text-xs">
              {(["Auto", "Products", "Services", "Food", "Grocery", "Medicine", "Taxi", "Hotels", "Events", "Repairs"] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat as any)}
                    className={`px-3 py-1.5 rounded-xl border font-medium transition-all ${
                      selectedCategory === cat
                        ? "bg-purple-600 border-purple-400 text-white shadow-md"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting || (!wishText.trim() && !photoUrl)}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white text-xs font-extrabold shadow-lg shadow-purple-600/30 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Matching Providers...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-yellow-300" />
                  <span>POST WISH TO VENDORS</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
