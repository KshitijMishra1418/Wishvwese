export type UserRole = "user" | "seller" | "admin";

export type WishCategory =
  | "Products"
  | "Services"
  | "Food"
  | "Grocery"
  | "Medicine"
  | "Taxi"
  | "Hotels"
  | "Jobs"
  | "Freelancers"
  | "Rentals"
  | "Education"
  | "Travel"
  | "Events"
  | "Repairs"
  | "Emergency";

export type WishStatus =
  | "matching"
  | "offers_received"
  | "accepted"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface ConciergeSubTask {
  id: string;
  categoryName: string;
  title: string;
  description: string;
  status: "pending" | "offers_ready" | "booked";
  assignedSellerId?: string;
  estimatedPrice?: number;
}

export interface WishOffer {
  id: string;
  wishId: string;
  sellerId: string;
  sellerName: string;
  sellerBadge: string;
  sellerRating: number;
  sellerReviewsCount: number;
  sellerPhone?: string;
  price: number;
  currency: string;
  deliveryTimeframe: string;
  notes: string;
  createdAt: string;
  status: "pending" | "accepted" | "rejected";
}

export interface WishItem {
  id: string;
  userId: string;
  userName: string;
  userPhone?: string;
  title: string;
  description: string;
  category: WishCategory;
  budgetEstimate: string;
  numericBudget?: number;
  timeline: string;
  location: string;
  createdAt: string;
  status: WishStatus;
  isEmergency?: boolean;
  emergencyType?: string;
  isInstantChallenge?: boolean;
  expiresAt?: string; // For challenge count down
  isConciergeEvent?: boolean;
  conciergeTasks?: ConciergeSubTask[];
  intentTags: string[];
  photoUrl?: string;
  voiceAudioUrl?: string;
  offers: WishOffer[];
  acceptedOfferId?: string;
}

export interface OrderItem {
  id: string;
  wishId: string;
  wishTitle: string;
  category: WishCategory;
  userId: string;
  userName: string;
  sellerId: string;
  sellerName: string;
  amount: number;
  currency: string;
  status: "confirmed" | "in_transit" | "delivered" | "completed";
  orderedAt: string;
  completedAt?: string;
  deliveryAddress: string;
  trackingStep: number; // 1: Order Placed, 2: Provider Assigned, 3: On The Way, 4: Delivered
  ratingGiven?: number;
  reviewGiven?: string;
}

export interface SellerProfile {
  id: string;
  name: string;
  businessName: string;
  category: WishCategory;
  phone: string;
  email: string;
  badge: string;
  rating: number;
  reviewsCount: number;
  verified: boolean;
  totalEarnings: number;
  completedOrders: number;
  activeOffers: number;
  location: string;
  bio: string;
}

export interface EmergencyServiceItem {
  id: string;
  name: string;
  iconName: string;
  description: string;
  avgResponseTime: string;
  phone: string;
  category: string;
}

export interface ChatMessage {
  id: string;
  wishId: string;
  senderRole: "user" | "seller" | "concierge";
  senderName: string;
  text: string;
  timestamp: string;
  isAiResponse?: boolean;
}

export interface WalletTransaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  title: string;
  timestamp: string;
  status: "success" | "pending";
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  walletBalance: number;
  rewardsPoints: number;
  familyMode: boolean;
  language: "Hindi" | "English" | "Hinglish";
  currency: "INR" | "USD";
}

export interface AdminMetrics {
  totalWishesCount: number;
  activeSellersCount: number;
  matchedRatePercentage: number;
  totalVolumeINR: number;
  commissionEarnedINR: number;
  emergencyAlertsTriggered: number;
}
