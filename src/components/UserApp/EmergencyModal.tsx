import React, { useState } from "react";
import { useWishVerse } from "../../context/WishVerseContext";
import { emergencyServices } from "../../data/initialData";
import {
  ShieldAlert,
  X,
  PhoneCall,
  Flame,
  Ambulance,
  Building2,
  Stethoscope,
  Pill,
  Zap,
  Wrench,
  Car,
  Key,
  Droplet,
  AlertTriangle,
  MapPin,
  CheckCircle2,
  Loader2,
} from "lucide-react";

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  const { triggerEmergencyWish } = useWishVerse();
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [customNote, setCustomNote] = useState("");
  const [isDispatching, setIsDispatching] = useState(false);
  const [dispatchSuccess, setDispatchSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Ambulance":
        return Ambulance;
      case "Building2":
        return Building2;
      case "Stethoscope":
        return Stethoscope;
      case "Pill":
        return Pill;
      case "ShieldAlert":
        return ShieldAlert;
      case "Flame":
        return Flame;
      case "Zap":
        return Zap;
      case "Wrench":
        return Wrench;
      case "Car":
        return Car;
      case "Key":
        return Key;
      case "Droplet":
        return Droplet;
      default:
        return AlertTriangle;
    }
  };

  const handleTrigger = (serviceName: string) => {
    setIsDispatching(true);
    setSelectedService(serviceName);

    setTimeout(() => {
      triggerEmergencyWish(serviceName, customNote);
      setIsDispatching(false);
      setDispatchSuccess(serviceName);

      setTimeout(() => {
        setDispatchSuccess(null);
        setSelectedService(null);
        setCustomNote("");
        onClose();
      }, 2500);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-red-600/50 rounded-3xl shadow-2xl overflow-hidden text-white my-8">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-red-950 via-slate-900 to-slate-900 border-b border-red-800/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-600/40 ring-4 ring-red-600/30 animate-pulse">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-white">EMERGENCY MODE</h2>
                <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider">
                  1-Tap Priority Dispatch
                </span>
              </div>
              <p className="text-xs text-red-200/80">Immediate Siren Priority Route to Nearby Verified Response Units</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-6">
          
          {dispatchSuccess ? (
            <div className="p-8 text-center space-y-4 bg-red-950/40 border border-red-500/50 rounded-2xl">
              <div className="w-16 h-16 rounded-full bg-emerald-500 text-slate-950 mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/40 animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-white">
                🚨 Emergency {dispatchSuccess} Dispatched!
              </h3>
              <p className="text-sm text-red-200 max-w-md mx-auto">
                Live GPS beacon active. Priority response unit is en-route to Connaught Place, New Delhi with estimated ETA under 8 minutes.
              </p>
            </div>
          ) : (
            <>
              {/* Note Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-red-200 uppercase tracking-wider">
                    Optional Situation Note / Landmark
                  </label>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-red-400" />
                    Connaught Place, New Delhi (Live GPS)
                  </span>
                </div>

                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="e.g. Near Metro Gate #3, patient has severe chest discomfort..."
                  className="w-full bg-slate-950 border border-red-900/60 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                />
              </div>

              {/* Grid of 12 Emergency Services */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Select Emergency Service to Dispatch
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {emergencyServices.map((service) => {
                    const IconComp = getIcon(service.iconName);
                    const isSelected = selectedService === service.name;

                    return (
                      <button
                        key={service.id}
                        disabled={isDispatching}
                        onClick={() => handleTrigger(service.name)}
                        className={`flex flex-col items-start p-3.5 rounded-2xl border text-left transition-all space-y-2 group ${
                          isSelected
                            ? "bg-red-600 border-red-400 text-white shadow-lg shadow-red-600/40 ring-2 ring-red-400"
                            : "bg-slate-950/90 hover:bg-slate-800/90 border-slate-800 text-slate-200 hover:border-red-600/40"
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div className="w-9 h-9 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-400 group-hover:scale-110 transition-transform">
                            <IconComp className="w-5 h-5" />
                          </div>
                          <span className="text-[10px] font-bold text-amber-300 bg-amber-950/80 px-1.5 py-0.5 rounded border border-amber-800/60">
                            {service.avgResponseTime}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-bold text-xs text-white group-hover:text-red-300 transition-colors">
                            {service.name}
                          </h4>
                          <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{service.description}</p>
                        </div>

                        <div className="pt-1.5 border-t border-slate-800/80 w-full flex items-center justify-between text-[10px] font-mono font-bold text-red-400">
                          <span className="flex items-center gap-1">
                            <PhoneCall className="w-3 h-3" />
                            {service.phone}
                          </span>
                          <span className="text-slate-400 group-hover:text-white">TAP TO DISPATCH →</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

        </div>

      </div>
    </div>
  );
};
