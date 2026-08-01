import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini API client safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API: Parse Wish with AI
app.post("/api/ai/parse-wish", async (req, res) => {
  try {
    const { wishText, photoDescription, isVoice } = req.body;
    if (!wishText && !photoDescription) {
      return res.status(400).json({ error: "Wish text or image description is required." });
    }

    const ai = getGeminiClient();
    const prompt = `Analyze this user wish for WishVerse app (Tagline: "Bas wish karo, baaki WishVerse karega").
User Input: "${wishText || photoDescription}"
${isVoice ? "Note: Transcribed from voice input." : ""}

Return a structured JSON object with:
1. title: A clear, concise title (max 8 words)
2. description: Expanded clean requirement summary
3. category: Exactly one of ["Products", "Services", "Food", "Grocery", "Medicine", "Taxi", "Hotels", "Jobs", "Freelancers", "Rentals", "Education", "Travel", "Events", "Repairs", "Emergency"]
4. budgetEstimate: Estimated price in INR (e.g. 500, 15000, 300000). Numerical value or range text.
5. timelineEstimate: Recommended completion timeframe (e.g., "2 hours", "Today", "2 days", "1 month")
6. isEmergency: boolean (true if urgent medical, police, breakdown, repair, fire)
7. emergencyType: string or null (e.g., "Ambulance", "Electrician", "Locksmith" if emergency, else null)
8. isConciergeEvent: boolean (true if complex multi-service event like wedding "Meri shaadi hai", birthday party, office launch, home renovation)
9. conciergeBreakdown: Array of sub-services required if isConciergeEvent is true (e.g., ["Venue", "Catering", "Decoration", "Photography", "Makeup", "Music", "Invitations"]). Empty array if not a concierge event.
10. intentTags: Array of 3-5 relevant search tags (e.g., ["Wedding", "Catering", "Delhi", "Budget-Friendly"])
`;

    if (ai) {
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              category: { type: Type.STRING },
              budgetEstimate: { type: Type.STRING },
              timelineEstimate: { type: Type.STRING },
              isEmergency: { type: Type.BOOLEAN },
              emergencyType: { type: Type.STRING },
              isConciergeEvent: { type: Type.BOOLEAN },
              conciergeBreakdown: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              intentTags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ["title", "description", "category", "budgetEstimate", "timelineEstimate", "isEmergency", "isConciergeEvent", "conciergeBreakdown", "intentTags"],
          },
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({ success: true, data: parsed });
    }

    // Heuristic Fallback if Gemini API key is missing
    const textLower = (wishText || photoDescription || "").toLowerCase();
    const isEmergency = textLower.includes("ambulance") || textLower.includes("doctor") || textLower.includes("police") || textLower.includes("plumber") || textLower.includes("locksmith") || textLower.includes("urgent");
    const isWedding = textLower.includes("shaadi") || textLower.includes("wedding") || textLower.includes("marriage");
    const isCake = textLower.includes("cake") || textLower.includes("bakery") || textLower.includes("pastry");

    let cat = "Services";
    if (isEmergency) cat = "Emergency";
    else if (isWedding) cat = "Events";
    else if (isCake) cat = "Food";

    return res.json({
      success: true,
      data: {
        title: wishText ? (wishText.length > 50 ? wishText.substring(0, 47) + "..." : wishText) : "Custom Wish Request",
        description: wishText || photoDescription || "User custom wish requirement",
        category: cat,
        budgetEstimate: isWedding ? "₹2,50,000" : isCake ? "₹500" : "₹1,500",
        timelineEstimate: isCake ? "2 hours" : "1-3 days",
        isEmergency,
        emergencyType: isEmergency ? "Urgent Assistance" : null,
        isConciergeEvent: isWedding,
        conciergeBreakdown: isWedding ? ["Venue", "Catering", "Decoration", "Photography", "Makeup", "Music", "Invitations"] : [],
        intentTags: isWedding ? ["Wedding", "Catering", "Venue", "Event"] : ["WishVerse", "LocalService"],
      },
    });
  } catch (error: any) {
    console.error("Parse wish error:", error);
    res.status(500).json({ error: error.message || "Failed to parse wish." });
  }
});

// API: AI Seller Offer Generator (Simulates AI-driven competing seller proposals)
app.post("/api/ai/generate-offers", async (req, res) => {
  try {
    const { wishTitle, wishDescription, category, budget, userLocation } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const prompt = `Generate 2 distinct competitive seller/provider offer responses for this WishVerse wish:
Title: "${wishTitle}"
Description: "${wishDescription}"
Category: "${category}"
Budget Target: "${budget}"
Location: "${userLocation || "Near User Location"}"

Return JSON array of 2 objects:
- sellerName: Business name
- sellerBadge: string ("Verified Business ✅", "Top Rated ⭐", "Local Favorite 🏆")
- offerPrice: number (INR amount)
- deliveryTime: string (e.g. "45 mins", "1 day", "2 hours")
- proposalNote: A persuasive, friendly message detailing what they include
- rating: number (e.g. 4.8, 4.9, 5.0)
- totalReviews: number (e.g. 142)
`;
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                sellerName: { type: Type.STRING },
                sellerBadge: { type: Type.STRING },
                offerPrice: { type: Type.NUMBER },
                deliveryTime: { type: Type.STRING },
                proposalNote: { type: Type.STRING },
                rating: { type: Type.NUMBER },
                totalReviews: { type: Type.NUMBER },
              },
              required: ["sellerName", "sellerBadge", "offerPrice", "deliveryTime", "proposalNote", "rating", "totalReviews"],
            },
          },
        },
      });

      const offers = JSON.parse(response.text || "[]");
      return res.json({ success: true, offers });
    }

    // Fallback simulated offers
    return res.json({
      success: true,
      offers: [
        {
          sellerName: "Express " + (category || "Service") + " Hub",
          sellerBadge: "Verified Business ✅",
          offerPrice: 450,
          deliveryTime: "1 hour",
          proposalNote: "We can fulfill this wish immediately with top quality guarantee!",
          rating: 4.9,
          totalReviews: 89,
        },
        {
          sellerName: "Premium " + (category || "Provider") + " Co.",
          sellerBadge: "Top Rated ⭐",
          offerPrice: 400,
          deliveryTime: "2 hours",
          proposalNote: "Best price match! Includes free doorstep handling and 100% satisfaction guarantee.",
          rating: 4.8,
          totalReviews: 156,
        },
      ],
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to generate offers." });
  }
});

// API: AI Wish Concierge Chat
app.post("/api/ai/concierge-chat", async (req, res) => {
  try {
    const { messages, currentWish } = req.body;
    const ai = getGeminiClient();

    const systemInstruction = `You are "WishVerse AI Concierge", the smart AI personal assistant for WishVerse platform (Tagline: "Bas wish karo, baaki WishVerse karega.").
Your job is to assist users in crafting perfect wishes, planning events (weddings, parties, home moves), estimating budgets, finding nearby providers, and answering any platform questions politely in simple English or Hinglish.
Keep responses concise, warm, helpful, and action-oriented.`;

    if (ai) {
      const formattedHistory = messages.map((m: any) => `${m.role === 'user' ? 'User' : 'Concierge'}: ${m.content}`).join("\n");
      const prompt = `${systemInstruction}\n\nContext Wish: ${JSON.stringify(currentWish || {})}\n\nChat History:\n${formattedHistory}\n\nConcierge:`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
      });

      return res.json({ success: true, reply: response.text });
    }

    return res.json({
      success: true,
      reply: "Namaste! I am your WishVerse AI Concierge. Just tell me what you need—whether it's a birthday cake in 2 hours, event planning for a wedding, or an urgent plumber—and I'll organize options and verified offers for you right away!",
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Concierge chat error." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`WishVerse server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
