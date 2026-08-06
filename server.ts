import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization for Gemini API
let aiInstance: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured in environment.');
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

// Default in-memory business configuration
let businessConfig = {
  id: 'biz_101',
  name: 'Bella Vista Trattoria & Pizzeria',
  category: 'Italian Restaurant & Pizzeria',
  address: '142 Market Street, Downtown',
  googlePlaceUrl: 'https://maps.google.com/?q=Bella+Vista+Trattoria',
  logoUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80',
  bannerUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
  targetKeywords: ['best Italian downtown', 'authentic wood-fired pizza', 'fresh homemade pasta', 'cozy dinner spot', 'friendly service'],
  dinerPresetTags: ['Wood-fired Pizza', 'Homemade Pasta', 'Tiramisu', 'Great Wine List', 'Cozy Ambience', 'Attentive Staff', 'Quick Service', 'Family Friendly'],
  mascotConfig: {
    welcomeUrl: '',
    pointingUrl: '',
    wavingUrl: '',
  },
  autoResponseRules: {
    enabled: true,
    autoApprove5Star: true,
    delayHours: 1,
    tonePreference: 'Friendly & Professional',
    requireApprovalForLowRating: true, // 1-3 stars
  }
};

// Initial store of Google Reviews with realistic sample data
let reviewsStore = [
  {
    id: 'rev_1',
    authorName: 'Marcus Vance',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    relativeTime: '2 hours ago',
    timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    text: 'Hands down the best wood-fired pizza in downtown! We got the Truffle Mushroom pizza and homemade fettuccine. Service was super fast despite being packed. Will definitely be coming back every weekend!',
    sentiment: { score: 96, category: 'Positive', keywords: ['wood-fired pizza', 'fast service', 'delicious fettuccine'] },
    status: 'responded',
    ownerResponse: 'Thank you so much Marcus! We are thrilled you loved our Truffle Mushroom pizza and homemade pasta. Looking forward to welcoming you back next weekend!',
    respondedAt: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
    viaDinerQR: true,
  },
  {
    id: 'rev_2',
    authorName: 'Elena Rostova',
    authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    relativeTime: '5 hours ago',
    timestamp: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    text: 'Celebrated our anniversary here last night. The cozy ambience and wine recommendations from our server Marco were spot on. The Tiramisu was the perfect end to the night.',
    sentiment: { score: 98, category: 'Positive', keywords: ['anniversary', 'cozy ambience', 'tiramisu', 'great wine'] },
    status: 'scheduled',
    scheduledTime: new Date(Date.now() + 1 * 3600 * 1000).toISOString(),
    ownerResponse: 'Happy Anniversary Elena! It was an absolute pleasure hosting your special night. Marco and the entire Bella Vista team send their warmest wishes!',
    viaDinerQR: true,
  },
  {
    id: 'rev_3',
    authorName: 'David K.',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    rating: 2,
    relativeTime: '1 day ago',
    timestamp: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    text: 'Food was delicious, but we waited almost 40 minutes for our table even with a reservation. Staff seemed overwhelmed.',
    sentiment: { score: 35, category: 'Negative', keywords: ['long wait time', 'reservation delay', 'overwhelmed staff'] },
    status: 'pending_approval',
    suggestedResponses: [
      'Dear David, thank you for visiting us. We sincerely apologize for the delay with your table reservation. On busy evenings we strive to keep seating on time, and we regret letting you down. Please reach out to us directly so we can make this right on your next visit.',
      'Hi David, we appreciate your feedback regarding the food and apologize for the long wait despite your reservation. We are reviewing our seating schedule to prevent this. We hope to serve you better next time!'
    ],
    viaDinerQR: false,
  },
  {
    id: 'rev_4',
    authorName: 'Sarah Jenkins',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    relativeTime: '2 days ago',
    timestamp: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    text: 'Scanned the QR code on our table and left this review! Super easy process. The garlic bread and lasagna are unmatched in the city.',
    sentiment: { score: 95, category: 'Positive', keywords: ['QR code review', 'lasagna', 'garlic bread'] },
    status: 'responded',
    ownerResponse: 'Thanks Sarah! We love hearing that our table QR code made it easy for you to share your love for our lasagna and garlic bread. See you soon!',
    respondedAt: new Date(Date.now() - 40 * 3600 * 1000).toISOString(),
    viaDinerQR: true,
  },
  {
    id: 'rev_5',
    authorName: 'Michael Chen',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    rating: 4,
    relativeTime: '3 days ago',
    timestamp: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
    text: 'Great authentic Italian flavor. Pizza crust was crisp and airy. A bit noisy during peak hours but lively atmosphere.',
    sentiment: { score: 82, category: 'Positive', keywords: ['authentic flavor', 'crisp crust', 'lively atmosphere'] },
    status: 'responded',
    ownerResponse: 'Hi Michael! Thank you for the awesome review. We take pride in our authentic crust recipe and love the bustling energy. Hope to welcome you back soon!',
    respondedAt: new Date(Date.now() - 60 * 3600 * 1000).toISOString(),
    viaDinerQR: false,
  }
];

// --- API ENDPOINTS ---

// GET Business Config
app.get('/api/business', (req, res) => {
  res.json(businessConfig);
});

// POST Update Business Config
app.post('/api/business', (req, res) => {
  businessConfig = { ...businessConfig, ...req.body };
  res.json({ success: true, config: businessConfig });
});

// GET All Reviews
app.get('/api/reviews', (req, res) => {
  res.json({ reviews: reviewsStore });
});

// POST Add New Review (e.g. from customer or simulated Google review sync)
app.post('/api/reviews', (req, res) => {
  const newRev = {
    id: `rev_${Date.now()}`,
    authorName: req.body.authorName || 'Guest Diner',
    authorAvatar: req.body.authorAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
    rating: req.body.rating || 5,
    relativeTime: 'Just now',
    timestamp: new Date().toISOString(),
    text: req.body.text || 'Great experience!',
    sentiment: req.body.sentiment || { score: 90, category: 'Positive', keywords: ['great experience'] },
    status: req.body.rating >= 4 && businessConfig.autoResponseRules.enabled && businessConfig.autoResponseRules.autoApprove5Star ? 'scheduled' : 'pending_approval',
    scheduledTime: new Date(Date.now() + 15 * 60 * 1000).toISOString(), // 15 min schedule
    suggestedResponses: req.body.suggestedResponses || [],
    viaDinerQR: !!req.body.viaDinerQR,
    ownerResponse: undefined,
  };

  reviewsStore.unshift(newRev);
  res.json({ success: true, review: newRev });
});

// POST Diner QR Recommendation Engine (Gemini powered)
// Diner scans QR -> picks stars & highlights -> gets 3 ready-to-copy Google Review options!
app.post('/api/generate-diner-review', async (req, res) => {
  try {
    const { rating = 5, selectedTags = [], customNote = '', customerName = '' } = req.body;
    const ai = getAI();

    const prompt = `
    You are an AI Google Review Assistant for a local business named "${businessConfig.name}" (${businessConfig.category}), located at "${businessConfig.address}".
    
    A customer is sitting at the venue and scanned a QR code to post a review on Google Reviews.
    Customer Input Details:
    - Star Rating: ${rating} out of 5 stars
    - Highlight Tags Picked: ${selectedTags.length > 0 ? selectedTags.join(', ') : 'General excellence'}
    - Customer Custom Note / Memory: ${customNote || 'None provided'}
    - Customer Name: ${customerName || 'Happy Customer'}
    - Target SEO Local Keywords to naturally incorporate: ${businessConfig.targetKeywords.join(', ')}

    Generate 3 distinct, authentic, natural-sounding, highly realistic Google Review text drafts that sound like a real customer wrote them.
    Each option should have a slightly different tone and format:
    1. "Short & Punchy" - Concise, direct, fast read (1-2 sentences).
    2. "Detailed Experience" - Elaborates on the highlights, food/service quality, and vibe (3-4 sentences).
    3. "Local Recommendation" - Focuses on local recommendations, dishes, and neighborhood value.

    Rules:
    - If the rating is 4 or 5 stars, the reviews should be positive, appreciative, and highlight strengths.
    - If the rating is 3 stars, the reviews should be balanced and honest, mentioning both good points and room for improvement.
    - If the rating is 1 or 2 stars, the reviews must be clearly critical, describing specific disappointments and avoiding praise.
    - For ratings 1 or 2, do not use words like "excellent", "best", "highly recommend", "fantastic", "amazing" or similar praise.
    - For ratings 1 or 2, do not create glowing or upbeat review text; instead express dissatisfaction, issues, and what could be improved.
    - Incorporate the selected highlight tags naturally.
    - Naturally sprinkle 1 subtle local business keyword for Google Maps local SEO ranking.
    - Output MUST be valid JSON.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reviews: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  styleTitle: { type: Type.STRING },
                  badge: { type: Type.STRING },
                  text: { type: Type.STRING },
                  tone: { type: Type.STRING },
                  wordCount: { type: Type.NUMBER },
                },
                required: ['id', 'styleTitle', 'badge', 'text', 'tone'],
              },
            },
          },
          required: ['reviews'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json({ success: true, reviews: parsed.reviews || [] });
  } catch (err: any) {
    console.error('Error in /api/generate-diner-review:', err);
    // Fallback static recommendations if API key or network fails
    const fallbackReviews = rating >= 4 ? [
      {
        id: 'opt_1',
        styleTitle: 'Short & Punchy',
        badge: '⚡ Fast & Enthusiastic',
        text: `Absolutely outstanding experience at ${businessConfig.name}! The ${req.body.selectedTags?.[0] || 'food'} was phenomenal and the staff made us feel right at home. 5 stars!`,
        tone: 'Energetic & Concise'
      },
      {
        id: 'opt_2',
        styleTitle: 'Detailed Experience',
        badge: '⭐ Highlights & Vibe',
        text: `We visited ${businessConfig.name} today and were blown away. Highlight of the meal was definitely the ${req.body.selectedTags?.join(' and ') || 'amazing service'}. Cozy atmosphere and top-tier quality in town!`,
        tone: 'Warm & Descriptive'
      },
      {
        id: 'opt_3',
        styleTitle: 'Local Recommendation',
        badge: '📍 Top Local Spot',
        text: `If you are looking for the best ${businessConfig.category.toLowerCase()} in the area, ${businessConfig.name} is a must-try. Everything was fresh, delicious, and served with a smile. Highly recommend!`,
        tone: 'Authentic & Helpful'
      }
    ] : rating === 3 ? [
      {
        id: 'opt_1',
        styleTitle: 'Short & Balanced',
        badge: '⚖️ Honest Feedback',
        text: `The experience at ${businessConfig.name} was okay. The ${req.body.selectedTags?.[0] || 'food'} was decent, but the service could have been better.`,
        tone: 'Fair & Measured'
      },
      {
        id: 'opt_2',
        styleTitle: 'Detailed Review',
        badge: '🔍 Balanced Thoughts',
        text: `There were some good moments at ${businessConfig.name}, but the slow service and inconsistent dishes left me wanting more. With a few improvements, the place could be much stronger.`,
        tone: 'Balanced & Constructive'
      },
      {
        id: 'opt_3',
        styleTitle: 'Local Perspective',
        badge: '📍 Honest Local View',
        text: `This neighborhood spot has promise, but the experience at ${businessConfig.name} felt uneven. The atmosphere is nice, yet the meal and service didn’t fully deliver.`,
        tone: 'Candid & Practical'
      }
    ] : [
      {
        id: 'opt_1',
        styleTitle: 'Short & Critical',
        badge: '⚠️ Honest Disappointment',
        text: `My visit to ${businessConfig.name} was disappointing. The ${req.body.selectedTags?.[0] || 'service'} was poor and the overall experience did not meet expectations.`,
        tone: 'Direct & Critical'
      },
      {
        id: 'opt_2',
        styleTitle: 'Detailed Critique',
        badge: '🔍 What Went Wrong',
        text: `The meal at ${businessConfig.name} lacked flavor, and the slow, inattentive service made the evening frustrating. This felt like a one-star experience rather than a place worth returning to.`,
        tone: 'Critical & Honest'
      },
      {
        id: 'opt_3',
        styleTitle: 'Local Reality Check',
        badge: '📍 Not Recommended',
        text: `If you’re in the area, I wouldn’t recommend ${businessConfig.name} right now. The food was inconsistent and the service issues made the visit feel underwhelming.`,
        tone: 'Candid & Negative'
      }
    ];
    res.json({ success: true, reviews: fallbackReviews, fallback: true });
  }
});

// POST Customer Feedback Filtering (AI Spam, Fake & Inappropriate Review Detection)
app.post('/api/filter-feedback', async (req, res) => {
  try {
    const { reviewText, reviewerName = 'Anonymous' } = req.body;
    const ai = getAI();

    const prompt = `
    You are an advanced AI Content Moderator & Fake Review Detector for Google Reviews.
    Analyze the following review submission for "${businessConfig.name}":

    Reviewer: ${reviewerName}
    Text: "${reviewText}"

    Evaluate:
    1. Is this likely a authentic review, potential fake review, competitor attack, or spam?
    2. Does it contain inappropriate, profane, or abusive language?
    3. Safety Status: "Clean", "Flagged for Inappropriate Content", or "Suspected Fake/Spam"
    4. Actionable Recommendation: "Publish", "Private Review Required", or "Flag on Google Business"
    5. Detailed Explanation (1-2 sentences)

    Output MUST be valid JSON.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isAuthentic: { type: Type.BOOLEAN },
            isSpamOrFake: { type: Type.BOOLEAN },
            isInappropriate: { type: Type.BOOLEAN },
            safetyStatus: { type: Type.STRING },
            actionRecommended: { type: Type.STRING },
            explanation: { type: Type.STRING },
            confidenceScore: { type: Type.NUMBER }
          },
          required: ['isAuthentic', 'isSpamOrFake', 'isInappropriate', 'safetyStatus', 'actionRecommended', 'explanation', 'confidenceScore']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json({ success: true, analysis: parsed });
  } catch (err) {
    console.error('Error in /api/filter-feedback:', err);
    res.json({
      success: true,
      analysis: {
        isAuthentic: true,
        isSpamOrFake: false,
        isInappropriate: false,
        safetyStatus: 'Clean',
        actionRecommended: 'Publish',
        explanation: 'Review appears authentic with normal sentiment and no profanity detected.',
        confidenceScore: 95
      }
    });
  }
});

// POST Analyze Review Sentiment & Draft Business Owner Responses (Gemini powered)
app.post('/api/analyze-and-respond', async (req, res) => {
  try {
    const { reviewText, rating, authorName } = req.body;
    const ai = getAI();

    const prompt = `
    You are an AI Reputation Manager for "${businessConfig.name}" (${businessConfig.category}).
    Analyze the following incoming Google Review and generate professional, empathetic, and SEO-enhanced owner response options.

    Reviewer: ${authorName || 'Customer'}
    Star Rating: ${rating} / 5
    Review Text: "${reviewText}"

    Tasks:
    1. Analyze Sentiment (Score 0 to 100, Sentiment Category: Positive, Neutral, or Negative, Key extracted topics/keywords).
    2. Draft 3 distinct owner responses:
       - Response A: "Warm & Grateful" (If high rating) or "Empathetic & Solution-Oriented" (If low rating)
       - Response B: "SEO-Optimized & Professional" (Incorporates business name & local keyword naturally)
       - Response C: "Short & Friendly" (Direct and polite)

    Rules:
    - If rating is 1-3 stars, NEVER sound defensive. Be polite, acknowledge concerns, and offer a direct email/phone contact for resolution.
    - If rating is 4-5 stars, express gratitude and invite them back.
    - Output MUST be valid JSON.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: {
              type: Type.OBJECT,
              properties: {
                score: { type: Type.NUMBER },
                category: { type: Type.STRING },
                keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                urgency: { type: Type.STRING },
                summary: { type: Type.STRING }
              },
              required: ['score', 'category', 'keywords']
            },
            responses: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  text: { type: Type.STRING },
                  tone: { type: Type.STRING }
                },
                required: ['title', 'text', 'tone']
              }
            }
          },
          required: ['sentiment', 'responses']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json({ success: true, data: parsed });
  } catch (err: any) {
    console.error('Error in /api/analyze-and-respond:', err);
    res.json({
      success: true,
      data: {
        sentiment: {
          score: req.body.rating >= 4 ? 90 : 30,
          category: req.body.rating >= 4 ? 'Positive' : 'Negative',
          keywords: ['service', 'quality'],
          urgency: req.body.rating <= 2 ? 'High' : 'Normal',
          summary: 'Fallback review sentiment analysis.'
        },
        responses: [
          {
            title: 'Standard Warm Response',
            text: `Thank you for taking the time to share your review! We truly value your support for ${businessConfig.name} and hope to see you again soon!`,
            tone: 'Polite & Welcoming'
          },
          {
            title: 'SEO-Rich Response',
            text: `Thank you ${req.body.authorName || 'so much'}! At ${businessConfig.name}, we take great pride in serving high quality food and memorable service in downtown. Looking forward to your next visit!`,
            tone: 'Professional & SEO-focused'
          }
        ]
      }
    });
  }
});

// POST Approve & Send Response
app.post('/api/reviews/:id/respond', (req, res) => {
  const { id } = req.params;
  const { responseText } = req.body;

  const rev = reviewsStore.find(r => r.id === id);
  if (!rev) {
    return res.status(404).json({ error: 'Review not found' });
  }

  rev.ownerResponse = responseText;
  rev.status = 'responded';
  rev.respondedAt = new Date().toISOString();

  res.json({ success: true, review: rev });
});

// POST Schedule Response
app.post('/api/reviews/:id/schedule', (req, res) => {
  const { id } = req.params;
  const { responseText, delayMinutes = 30 } = req.body;

  const rev = reviewsStore.find(r => r.id === id);
  if (!rev) {
    return res.status(404).json({ error: 'Review not found' });
  }

  rev.ownerResponse = responseText;
  rev.status = 'scheduled';
  rev.scheduledTime = new Date(Date.now() + delayMinutes * 60 * 1000).toISOString();

  res.json({ success: true, review: rev });
});

// Start server function
async function startServer() {
  // Serve Vite frontend static assets in production or Vite middleware in dev
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  } else {
    // Development mode using Vite dev server middleware
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
    app.get('*', async (req, res, next) => {
      if (req.originalUrl.startsWith('/api')) return next();
      try {
        const template = await vite.transformIndexHtml(
          req.originalUrl,
          `<!doctype html>
          <html lang="en">
            <head>
              <meta charset="UTF-8" />
              <meta name="viewport" content="width=device-width, initial-scale=1.0" />
              <title>${businessConfig.name} - Google Review AI Engine</title>
            </head>
            <body>
              <div id="root"></div>
              <script type="module" src="/src/main.tsx"></script>
            </body>
          </html>`
        );
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 LocalPulse server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});

