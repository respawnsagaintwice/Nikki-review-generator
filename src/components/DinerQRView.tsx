import React, { useState } from 'react';
import { Star, Sparkles, Copy, ExternalLink, CheckCircle2, RefreshCw, Smartphone, Send, ThumbsUp, MapPin } from 'lucide-react';
import { BusinessConfig, DinerGeneratedReview } from '../types';

interface DinerQRViewProps {
  businessConfig: BusinessConfig;
  onSimulateCustomerSubmit: (reviewText: string, rating: number, tags: string[], authorName: string) => void;
}

export const DinerQRView: React.FC<DinerQRViewProps> = ({
  businessConfig,
  onSimulateCustomerSubmit,
}) => {
  const [rating, setRating] = useState<number>(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([
    businessConfig.dinerPresetTags[0] || 'Wood-fired Pizza',
    businessConfig.dinerPresetTags[1] || 'Great Service'
  ]);
  const [customNote, setCustomNote] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(false);
  const [generatedReviews, setGeneratedReviews] = useState<DinerGeneratedReview[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [submittedIndex, setSubmittedIndex] = useState<number | null>(null);

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleGenerateReviews = async () => {
    setLoading(true);
    setCopiedIndex(null);
    setSubmittedIndex(null);

    try {
      const res = await fetch('/api/generate-diner-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rating,
          selectedTags,
          customNote,
          customerName: customerName || 'Happy Customer',
        }),
      });

      const data = await res.json();
      if (data.reviews && data.reviews.length > 0) {
        setGeneratedReviews(data.reviews);
      } else {
        throw new Error('No reviews returned');
      }
    } catch (err) {
      console.error(err);
      const fallbackReviews = rating >= 4 ? [
        {
          id: 'opt_1',
          styleTitle: 'Short & Punchy',
          badge: '⚡ Fast & Enthusiastic',
          text: `Fantastic food and top-notch service at ${businessConfig.name}! The ${
            selectedTags.join(' and ') || 'meal'
          } was amazing. 5 stars all the way!`,
          tone: 'Enthusiastic',
        },
        {
          id: 'opt_2',
          styleTitle: 'Detailed Experience',
          badge: '⭐ Highlights & Vibe',
          text: `Stopped by ${businessConfig.name} today. Beautiful atmosphere and delicious ${
            selectedTags[0] || 'dishes'
          }. Staff was friendly and attentive. Highly recommend this local gem!`,
          tone: 'Warm & Descriptive',
        },
      ] : rating === 3 ? [
        {
          id: 'opt_1',
          styleTitle: 'Short & Balanced',
          badge: '⚖️ Honest Feedback',
          text: `The visit to ${businessConfig.name} was okay. The ${
            selectedTags[0] || 'food'
          } was alright, but the service could have been better.`,
          tone: 'Fair & Measured',
        },
        {
          id: 'opt_2',
          styleTitle: 'Detailed Review',
          badge: '🔍 Constructive Feedback',
          text: `There were good elements at ${businessConfig.name}, but the slow service and inconsistent dishes left the experience feeling average.`,
          tone: 'Balanced & Practical',
        },
      ] : [
        {
          id: 'opt_1',
          styleTitle: 'Short & Honest',
          badge: '⚠️ Critical Feedback',
          text: `The visit to ${businessConfig.name} was disappointing. The ${
            selectedTags[0] || 'service'
          } was poor and overall it felt like a one-star experience.`,
          tone: 'Candid & Critical',
        },
        {
          id: 'opt_2',
          styleTitle: 'Detailed Critique',
          badge: '🔍 What Went Wrong',
          text: `The food lacked flavor and the service was slow at ${businessConfig.name}. I wouldn’t recommend it until they address the inconsistency.`,
          tone: 'Critical & Honest',
        },
      ];
      setGeneratedReviews(fallbackReviews);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyAndOpenGoogle = (reviewText: string, index: number) => {
    navigator.clipboard.writeText(reviewText);
    setCopiedIndex(index);

    // Open Google Review Link in a new tab
    if (businessConfig.googlePlaceUrl) {
      window.open(businessConfig.googlePlaceUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSimulatePost = (reviewText: string, index: number) => {
    setSubmittedIndex(index);
    onSimulateCustomerSubmit(
      reviewText,
      rating,
      selectedTags,
      customerName || 'Diner Guest'
    );
  };

  return (
    <div className="py-6 px-4 max-w-4xl mx-auto">
      {/* Overview Banner */}
      <div className="mb-6 bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 text-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Diner QR Experience Simulator</h2>
            <p className="text-xs text-slate-400">
              Simulates what customers see on their phones after scanning your table QR code.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          Target: Google Review Listing
        </div>
      </div>

      {/* Simulated Mobile Device Container */}
      <div className="max-w-md mx-auto bg-slate-950 rounded-[32px] border-4 border-slate-800 shadow-2xl overflow-hidden text-slate-900 font-sans">
        
        {/* Mobile Header */}
        <div className="relative bg-slate-900 text-white p-5 pt-8 pb-6 border-b border-slate-800">
          {/* Subtle Banner Background */}
          <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url(${businessConfig.bannerUrl})` }} />
          <div className="relative z-10 text-center">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-amber-400 mx-auto mb-2 shadow-lg bg-slate-800">
              <img src={businessConfig.logoUrl} alt={businessConfig.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="text-lg font-bold text-white tracking-tight">{businessConfig.name}</h3>
            <p className="text-xs text-slate-300 mt-0.5">{businessConfig.category}</p>
            <div className="mt-3 inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs px-3 py-1 rounded-full font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              1-Tap AI Review Generator
            </div>
          </div>
        </div>

        {/* Mobile Content Scroll Area */}
        <div className="p-5 bg-slate-900 text-slate-100 space-y-5">
          
          {/* Step 1: Star Rating Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 text-center">
              How was your experience?
            </label>
            <div className="flex items-center justify-center gap-2 bg-slate-800/80 p-3 rounded-2xl border border-slate-700/60">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-125 focus:outline-none"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= rating
                        ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                        : 'text-slate-600 hover:text-slate-500'
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-center text-xs text-amber-400 font-medium mt-1">
              {rating === 5 ? '⭐ Loved it! Excellent!' : rating === 4 ? '👍 Very Good!' : 'Feedback welcome'}
            </p>
          </div>

          {/* Step 2: Quick Highlight Tags */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Tap what you enjoyed (Optional):
            </label>
            <div className="flex flex-wrap gap-2">
              {businessConfig.dinerPresetTags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-blue-600 text-white border border-blue-400 shadow-sm'
                        : 'bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '}
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Optional Custom Note & Name */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Any specific dish or server praise? (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., Truffle pizza & Marco's great service"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Your Name (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., Alex"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Action Trigger Button */}
          <button
            type="button"
            onClick={handleGenerateReviews}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                Crafting tailored Google Reviews...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-slate-950" />
                Generate Recommended Review Options
              </>
            )}
          </button>

          {/* Step 4: Display Generated Review Recommendations */}
          {generatedReviews.length > 0 && (
            <div className="space-y-4 pt-3 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                  <ThumbsUp className="w-3.5 h-3.5 text-amber-400" />
                  Select Your Review & Post:
                </h4>
                <button
                  onClick={handleGenerateReviews}
                  className="text-[11px] text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Regenerate
                </button>
              </div>

              {generatedReviews.map((rev, idx) => (
                <div
                  key={rev.id || idx}
                  className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 space-y-3 relative overflow-hidden hover:border-slate-600 transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      {rev.styleTitle}
                    </span>
                    <span className="bg-amber-500/10 text-amber-300 text-[10px] font-medium px-2 py-0.5 rounded-full border border-amber-500/20">
                      {rev.badge || rev.tone}
                    </span>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed italic bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                    "{rev.text}"
                  </p>

                  <div className="flex flex-col gap-2 pt-1">
                    {/* Primary Button: Copy & Open Google Maps Review Link */}
                    <button
                      type="button"
                      onClick={() => handleCopyAndOpenGoogle(rev.text, idx)}
                      className="w-full py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                          Copied! Opening Google Reviews...
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <ExternalLink className="w-3.5 h-3.5" />
                          Copy & Post on Google Reviews
                        </>
                      )}
                    </button>

                    {/* Secondary Simulation Button for Business Owners testing */}
                    <button
                      type="button"
                      onClick={() => handleSimulatePost(rev.text, idx)}
                      className="w-full py-1.5 px-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-medium flex items-center justify-center gap-1 transition-colors border border-slate-600/40"
                    >
                      {submittedIndex === idx ? (
                        <span className="text-emerald-400 font-semibold flex items-center gap-1">
                          ✓ Sent to Inbox Dashboard!
                        </span>
                      ) : (
                        <>
                          <Send className="w-3 h-3 text-slate-400" />
                          Simulate Customer Post (Sends to Inbox)
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer note inside mobile view */}
          <p className="text-[10px] text-center text-slate-500 pt-2">
            Powered by LocalPulse Google Review AI
          </p>
        </div>
      </div>
    </div>
  );
};
