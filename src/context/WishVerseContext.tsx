import React, { createContext, useContext, useState, useEffect } from "react";
import {
  UserRole,
  WishItem,
  SellerProfile,
  OrderItem,
  ChatMessage,
  UserProfile,
  AdminMetrics,
  WalletTransaction,
  WishCategory,
  WishOffer,
} from "../types";
import {
  initialUserProfile,
  initialWishes,
  initialSellers,
  initialOrders,
  initialChats,
  initialWalletTransactions,
  initialAdminMetrics,
} from "../data/initialData";

interface WishVerseContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  user: UserProfile;
  updateUserProfile: (data: Partial<UserProfile>) => void;
  wishes: WishItem[];
  addWish: (rawWishText: string, photoUrl?: string, voiceAudioUrl?: string) => Promise<WishItem>;
  sellers: SellerProfile[];
  orders: OrderItem[];
  chats: ChatMessage[];
  walletTransactions: WalletTransaction[];
  adminMetrics: AdminMetrics;
  
  // Specific Actions
  acceptOffer: (wishId: string, offerId: string) => void;
  submitSellerOffer: (wishId: string, sellerId: string, price: number, deliveryTimeframe: string, notes: string) => void;
  sendChatMessage: (wishId: string, text: string, senderRole: "user" | "seller") => void;
  triggerEmergencyWish: (emergencyType: string, customNote?: string) => WishItem;
  addWalletMoney: (amount: number) => void;
  verifySeller: (sellerId: string, status: boolean) => void;
  registerSeller: (sellerData: Omit<SellerProfile, "id" | "verified" | "totalEarnings" | "completedOrders" | "activeOffers">) => SellerProfile;
  activeWishFilter: WishCategory | "All";
  setActiveWishFilter: (cat: WishCategory | "All") => void;
  currentDeviceFrame: boolean;
  toggleDeviceFrame: () => void;
}

const WishVerseContext = createContext<WishVerseContextType | undefined>(undefined);

export const WishVerseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>("user");
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("wv_user");
    return saved ? JSON.parse(saved) : initialUserProfile;
  });

  const [wishes, setWishes] = useState<WishItem[]>(() => {
    const saved = localStorage.getItem("wv_wishes");
    return saved ? JSON.parse(saved) : initialWishes;
  });

  const [sellers, setSellers] = useState<SellerProfile[]>(() => {
    const saved = localStorage.getItem("wv_sellers");
    return saved ? JSON.parse(saved) : initialSellers;
  });

  const [orders, setOrders] = useState<OrderItem[]>(() => {
    const saved = localStorage.getItem("wv_orders");
    return saved ? JSON.parse(saved) : initialOrders;
  });

  const [chats, setChats] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem("wv_chats");
    return saved ? JSON.parse(saved) : initialChats;
  });

  const [walletTransactions, setWalletTransactions] = useState<WalletTransaction[]>(() => {
    const saved = localStorage.getItem("wv_wallet_tx");
    return saved ? JSON.parse(saved) : initialWalletTransactions;
  });

  const [adminMetrics, setAdminMetrics] = useState<AdminMetrics>(initialAdminMetrics);
  const [activeWishFilter, setActiveWishFilter] = useState<WishCategory | "All">("All");
  const [currentDeviceFrame, setCurrentDeviceFrame] = useState<boolean>(false);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem("wv_user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("wv_wishes", JSON.stringify(wishes));
  }, [wishes]);

  useEffect(() => {
    localStorage.setItem("wv_sellers", JSON.stringify(sellers));
  }, [sellers]);

  useEffect(() => {
    localStorage.setItem("wv_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("wv_chats", JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem("wv_wallet_tx", JSON.stringify(walletTransactions));
  }, [walletTransactions]);

  const updateUserProfile = (data: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...data }));
  };

  const toggleDeviceFrame = () => {
    setCurrentDeviceFrame((prev) => !prev);
  };

  // Add Wish with AI parsing & automated seller matching
  const addWish = async (rawWishText: string, photoUrl?: string, voiceAudioUrl?: string): Promise<WishItem> => {
    let parsedData = {
      title: rawWishText.length > 40 ? rawWishText.substring(0, 37) + "..." : rawWishText,
      description: rawWishText,
      category: "Services" as WishCategory,
      budgetEstimate: "₹1,000",
      numericBudget: 1000,
      timeline: "Today",
      timelineEstimate: "2 hours",
      isEmergency: false,
      emergencyType: null as string | null,
      isConciergeEvent: false,
      conciergeBreakdown: [] as string[],
      intentTags: ["WishVerse", "CustomWish"],
    };

    try {
      const res = await fetch("/api/ai/parse-wish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wishText: rawWishText, photoDescription: photoUrl ? "User attached image" : undefined }),
      });
      if (res.ok) {
        const body = await res.json();
        if (body.success && body.data) {
          parsedData = { ...parsedData, ...body.data };
        }
      }
    } catch (e) {
      console.warn("AI parse wish server error, using fallback client parsing", e);
    }

    const isInstant = rawWishText.toLowerCase().includes("2 ghante") || rawWishText.toLowerCase().includes("urgent") || rawWishText.toLowerCase().includes("instant");

    const newWish: WishItem = {
      id: "wsh_" + Date.now(),
      userId: user.id,
      userName: user.name,
      userPhone: user.phone,
      title: parsedData.title,
      description: parsedData.description,
      category: (parsedData.category as WishCategory) || "Services",
      budgetEstimate: parsedData.budgetEstimate || "₹1,000",
      numericBudget: parseInt((parsedData.budgetEstimate || "").replace(/[^0-9]/g, "")) || 1000,
      timeline: parsedData.timelineEstimate || "2 hours",
      location: "Connaught Place, New Delhi",
      createdAt: "Just now",
      status: "matching",
      isEmergency: parsedData.isEmergency,
      emergencyType: parsedData.emergencyType || undefined,
      isInstantChallenge: isInstant,
      expiresAt: isInstant ? "1h 59m left" : undefined,
      isConciergeEvent: parsedData.isConciergeEvent,
      conciergeTasks: parsedData.conciergeBreakdown?.map((t, idx) => ({
        id: `cnt_${Date.now()}_${idx}`,
        categoryName: t,
        title: `${t} Service for ${parsedData.title}`,
        description: `Verified ${t} provider match for WishVerse Concierge`,
        status: "offers_ready",
        estimatedPrice: Math.floor((parsedData.numericBudget || 100000) / (parsedData.conciergeBreakdown.length || 1)),
      })),
      intentTags: parsedData.intentTags || ["WishVerse"],
      photoUrl,
      voiceAudioUrl,
      offers: [],
    };

    setWishes((prev) => [newWish, ...prev]);

    // Simulate AI smart seller offers generation after 2 seconds
    setTimeout(async () => {
      let generatedOffers: WishOffer[] = [];
      try {
        const offerRes = await fetch("/api/ai/generate-offers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            wishTitle: newWish.title,
            wishDescription: newWish.description,
            category: newWish.category,
            budget: newWish.budgetEstimate,
            userLocation: newWish.location,
          }),
        });
        if (offerRes.ok) {
          const offerBody = await offerRes.json();
          if (offerBody.success && Array.isArray(offerBody.offers)) {
            generatedOffers = offerBody.offers.map((o: any, idx: number) => ({
              id: `ofr_${Date.now()}_${idx}`,
              wishId: newWish.id,
              sellerId: `slr_${(idx % 4) + 1}`,
              sellerName: o.sellerName,
              sellerBadge: o.sellerBadge,
              sellerRating: o.rating,
              sellerReviewsCount: o.totalReviews,
              price: o.offerPrice,
              currency: "INR",
              deliveryTimeframe: o.deliveryTime,
              notes: o.proposalNote,
              createdAt: "Just now",
              status: "pending",
            }));
          }
        }
      } catch (err) {
        console.warn("Generate offers error", err);
      }

      if (generatedOffers.length === 0) {
        // Fallback offer
        generatedOffers = [
          {
            id: `ofr_${Date.now()}_0`,
            wishId: newWish.id,
            sellerId: "slr_1",
            sellerName: "Aman Delights & Express Hub",
            sellerBadge: "Verified Business ✅",
            sellerRating: 4.9,
            sellerReviewsCount: 210,
            price: newWish.numericBudget ? Math.round(newWish.numericBudget * 0.95) : 850,
            currency: "INR",
            deliveryTimeframe: newWish.timeline,
            notes: "We accept your wish! Guaranteed satisfaction with doorstep handling.",
            createdAt: "Just now",
            status: "pending",
          },
        ];
      }

      setWishes((prevWishes) =>
        prevWishes.map((w) =>
          w.id === newWish.id
            ? { ...w, status: "offers_received", offers: generatedOffers }
            : w
        )
      );
    }, 1800);

    return newWish;
  };

  // Emergency Mode Instant Trigger
  const triggerEmergencyWish = (emergencyType: string, customNote?: string): WishItem => {
    const emergencyWish: WishItem = {
      id: "wsh_emg_" + Date.now(),
      userId: user.id,
      userName: user.name,
      userPhone: user.phone,
      title: `🚨 EMERGENCY: ${emergencyType} Needed Urgently`,
      description: customNote || `Immediate dispatch requested for ${emergencyType} emergency.`,
      category: "Emergency",
      budgetEstimate: "Express Standard Rate",
      numericBudget: 500,
      timeline: "Immediate (Under 10 mins)",
      location: "Connaught Place, New Delhi (GPS Live Shared)",
      createdAt: "Just now",
      status: "offers_received",
      isEmergency: true,
      emergencyType,
      intentTags: ["Emergency", emergencyType, "LiveGPS"],
      offers: [
        {
          id: `ofr_emg_${Date.now()}`,
          wishId: `wsh_emg_${Date.now()}`,
          sellerId: "slr_3",
          sellerName: `WishVerse Emergency ${emergencyType} Response Unit`,
          sellerBadge: "Verified Emergency Patrol 🚨",
          sellerRating: 5.0,
          sellerReviewsCount: 450,
          sellerPhone: "108 / +91 800 555 0112",
          price: 500,
          currency: "INR",
          deliveryTimeframe: "6 mins away",
          notes: "Emergency unit active and en-route! Priority siren mode enabled.",
          createdAt: "Just now",
          status: "pending",
        },
      ],
    };

    setWishes((prev) => [emergencyWish, ...prev]);
    setAdminMetrics((prev) => ({
      ...prev,
      emergencyAlertsTriggered: prev.emergencyAlertsTriggered + 1,
    }));

    return emergencyWish;
  };

  // Accept Offer
  const acceptOffer = (wishId: string, offerId: string) => {
    const targetWish = wishes.find((w) => w.id === wishId);
    if (!targetWish) return;

    const targetOffer = targetWish.offers.find((o) => o.id === offerId);
    if (!targetOffer) return;

    // Deduct from wallet if available, or create order
    if (user.walletBalance >= targetOffer.price) {
      setUser((prev) => ({ ...prev, walletBalance: prev.walletBalance - targetOffer.price }));
      setWalletTransactions((prev) => [
        {
          id: `tx_${Date.now()}`,
          type: "debit",
          amount: targetOffer.price,
          title: `Wish Order: ${targetWish.title}`,
          timestamp: "Just now",
          status: "success",
        },
        ...prev,
      ]);
    }

    // Update wish status
    setWishes((prev) =>
      prev.map((w) =>
        w.id === wishId
          ? {
              ...w,
              status: "accepted",
              acceptedOfferId: offerId,
              offers: w.offers.map((o) =>
                o.id === offerId ? { ...o, status: "accepted" } : { ...o, status: "rejected" }
              ),
            }
          : w
      )
    );

    // Create Order Item
    const newOrder: OrderItem = {
      id: "ord_" + Math.floor(1000 + Math.random() * 9000),
      wishId: targetWish.id,
      wishTitle: targetWish.title,
      category: targetWish.category,
      userId: user.id,
      userName: user.name,
      sellerId: targetOffer.sellerId,
      sellerName: targetOffer.sellerName,
      amount: targetOffer.price,
      currency: "INR",
      status: "confirmed",
      orderedAt: "Just now",
      deliveryAddress: targetWish.location,
      trackingStep: 1,
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Simulate order progress steps
    setTimeout(() => {
      setOrders((prev) =>
        prev.map((o) => (o.id === newOrder.id ? { ...o, status: "in_transit", trackingStep: 3 } : o))
      );
    }, 4000);
  };

  // Seller Submit Custom Offer
  const submitSellerOffer = (
    wishId: string,
    sellerId: string,
    price: number,
    deliveryTimeframe: string,
    notes: string
  ) => {
    const seller = sellers.find((s) => s.id === sellerId) || sellers[0];
    const newOffer: WishOffer = {
      id: "ofr_" + Date.now(),
      wishId,
      sellerId: seller.id,
      sellerName: seller.businessName,
      sellerBadge: seller.badge,
      sellerRating: seller.rating,
      sellerReviewsCount: seller.reviewsCount,
      sellerPhone: seller.phone,
      price,
      currency: "INR",
      deliveryTimeframe,
      notes,
      createdAt: "Just now",
      status: "pending",
    };

    setWishes((prev) =>
      prev.map((w) =>
        w.id === wishId
          ? { ...w, status: "offers_received", offers: [newOffer, ...w.offers] }
          : w
      )
    );
  };

  // Send Chat Message
  const sendChatMessage = (wishId: string, text: string, senderRole: "user" | "seller") => {
    const newMsg: ChatMessage = {
      id: "msg_" + Date.now(),
      wishId,
      senderRole,
      senderName: senderRole === "user" ? user.name : "Verified Provider",
      text,
      timestamp: "Just now",
    };
    setChats((prev) => [...prev, newMsg]);
  };

  // Add Money to Wallet
  const addWalletMoney = (amount: number) => {
    setUser((prev) => ({ ...prev, walletBalance: prev.walletBalance + amount }));
    setWalletTransactions((prev) => [
      {
        id: "tx_" + Date.now(),
        type: "credit",
        amount,
        title: "Added Money via UPI / Card",
        timestamp: "Just now",
        status: "success",
      },
      ...prev,
    ]);
  };

  // Verify Seller (Admin function)
  const verifySeller = (sellerId: string, status: boolean) => {
    setSellers((prev) =>
      prev.map((s) =>
        s.id === sellerId
          ? { ...s, verified: status, badge: status ? "Verified Business ✅" : "Pending Verification ⏳" }
          : s
      )
    );
  };

  // Register New Seller
  const registerSeller = (
    sellerData: Omit<SellerProfile, "id" | "verified" | "totalEarnings" | "completedOrders" | "activeOffers">
  ): SellerProfile => {
    const newSeller: SellerProfile = {
      ...sellerData,
      id: "slr_" + Date.now(),
      verified: true,
      badge: "Verified Business ✅",
      totalEarnings: 0,
      completedOrders: 0,
      activeOffers: 0,
    };
    setSellers((prev) => [newSeller, ...prev]);
    return newSeller;
  };

  return (
    <WishVerseContext.Provider
      value={{
        role,
        setRole,
        user,
        updateUserProfile,
        wishes,
        addWish,
        sellers,
        orders,
        chats,
        walletTransactions,
        adminMetrics,
        acceptOffer,
        submitSellerOffer,
        sendChatMessage,
        triggerEmergencyWish,
        addWalletMoney,
        verifySeller,
        registerSeller,
        activeWishFilter,
        setActiveWishFilter,
        currentDeviceFrame,
        toggleDeviceFrame,
      }}
    >
      {children}
    </WishVerseContext.Provider>
  );
};

export const useWishVerse = () => {
  const context = useContext(WishVerseContext);
  if (!context) {
    throw new Error("useWishVerse must be used within a WishVerseProvider");
  }
  return context;
};
