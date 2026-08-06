import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Sparkles, Copy, ExternalLink, CheckCircle2, RefreshCw, QrCode, Settings, X, MapPin, ThumbsUp, Send, ChevronUp, ArrowUp, Smile } from 'lucide-react';
import { BusinessConfig, DinerGeneratedReview } from '../types';
import { QRCodeSVG } from './QRCodeSVG';
import { CharacterAvatar } from './CharacterAvatar';

interface NeubrutalistReviewGeneratorProps {
  businessConfig: BusinessConfig;
  onUpdateConfig: (updated: BusinessConfig) => void;
  onSimulateCustomerSubmit?: (reviewText: string, rating: number, tags: string[], authorName: string) => void;
}

export const NeubrutalistReviewGenerator: React.FC<NeubrutalistReviewGeneratorProps> = ({
  businessConfig,
  onUpdateConfig,
  onSimulateCustomerSubmit,
}) => {
  // Phase 1: Welcome Slider State (false = show swipe up welcome overlay)
  const [isWelcomed, setIsWelcomed] = useState<boolean>(false);

  // Phase 2 & 3: Rating Selected State (false = pose 2 pointing; true = pose 3 waving)
  const [hasRated, setHasRated] = useState<boolean>(false);

  const [rating, setRating] = useState<number>(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([
    businessConfig.dinerPresetTags[0] || 'Wood-fired Pizza',
    businessConfig.dinerPresetTags[1] || 'Friendly Service',
  ]);
  const [customNote, setCustomNote] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(false);
  const [generatedReviews, setGeneratedReviews] = useState<DinerGeneratedReview[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [submittedIndex, setSubmittedIndex] = useState<number | null>(null);

  // Modals for Business Owners
  const [showQRModal, setShowQRModal] = useState<boolean>(false);
  const [showSettingsModal, setShowSettingsModal] = useState<boolean>(false);

  const [editedConfig, setEditedConfig] = useState<BusinessConfig>(businessConfig);

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    setCopiedIndex(null);

    try {
      const res = await fetch('/api/generate-diner-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rating,
          selectedTags,
          customNote,
        }),
      });

      const data = await res.json();
      if (data.reviews && data.reviews.length > 0) {
        setGeneratedReviews(data.reviews);
      } else {
        throw new Error('Fallback needed');
      }
    } catch (err) {
      console.error(err);
      const fallbackReviews = rating >= 4 ? [
        {
          id: 'opt_1',
          styleTitle: '⚡ Fast & Enthusiastic',
          badge: 'Short & Punchy',
          text: `Absolutely outstanding experience at ${businessConfig.name}! The ${
            selectedTags.join(' and ') || 'food and service'
          } was phenomenal. Highly recommended!`,
          tone: 'Enthusiastic',
        },
        {
          id: 'opt_2',
          styleTitle: '⭐ Detailed Praise',
          badge: 'High Quality',
          text: `Visited ${businessConfig.name} today and was super impressed. The atmosphere was cozy, and the ${
            selectedTags[0] || 'dishes'
          } exceeded expectations. Friendly staff and fast service!`,
          tone: 'Warm & Descriptive',
        },
        {
          id: 'opt_3',
          styleTitle: '📍 Local Gem',
          badge: 'Top Recommendation',
          text: `If you are looking for the best ${businessConfig.category.toLowerCase()} in town, ${
            businessConfig.name
          } is a must-visit! Top tier quality and wonderful hospitality.`,
          tone: 'Authentic Foodie',
        },
      ] : rating === 3 ? [
        {
          id: 'opt_1',
          styleTitle: '⚖️ Honest Feedback',
          badge: 'Short & Balanced',
          text: `The experience at ${businessConfig.name} was okay. The ${
            selectedTags[0] || 'food'
          } was decent, but the service could have been better.`,
          tone: 'Fair & Measured',
        },
        {
          id: 'opt_2',
          styleTitle: '🔍 Balanced Review',
          badge: 'Detailed Feedback',
          text: `There were some good parts to the visit, but the slow service and inconsistent dishes left me underwhelmed. With a few fixes, this could be a much better spot.`,
          tone: 'Balanced & Constructive',
        },
        {
          id: 'opt_3',
          styleTitle: '📍 Local Reality Check',
          badge: 'Candid Local View',
          text: `This spot has potential, but the visit at ${businessConfig.name} felt uneven. The atmosphere is nice, yet the overall experience didn't fully deliver.`,
          tone: 'Candid & Practical',
        },
      ] : [
        {
          id: 'opt_1',
          styleTitle: '⚠️ Real & Critical',
          badge: 'Short & Honest',
          text: `My visit to ${businessConfig.name} was disappointing. The ${
            selectedTags[0] || 'service'
          } was poor and the experience did not live up to expectations.`,
          tone: 'Direct & Critical',
        },
        {
          id: 'opt_2',
          styleTitle: '🔍 Detailed Critique',
          badge: 'What Went Wrong',
          text: `The food at ${businessConfig.name} lacked flavor and the service was slow and inattentive. Overall, this felt like a one-star experience rather than something I'd recommend.`,
          tone: 'Critical & Honest',
        },
        {
          id: 'opt_3',
          styleTitle: '📍 Local Reality Check',
          badge: 'Not Recommended',
          text: `For a neighborhood spot, ${businessConfig.name} fell short. The inconsistent dishes and poor service made the visit underwhelming.`,
          tone: 'Candid & Negative',
        },
      ];
      setGeneratedReviews(fallbackReviews);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyAndRedirect = (text: string, index: number) => {
    // Copy text to clipboard
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);

    // Redirect / open Google Reviews URL in new tab
    const redirectUrl = businessConfig.googlePlaceId
      ? `https://search.google.com/local/writereview?placeid=${businessConfig.googlePlaceId}`
      : businessConfig.googlePlaceUrl;

    setTimeout(() => {
      if (redirectUrl) {
        window.open(redirectUrl, '_blank', 'noopener,noreferrer');
      }
    }, 400);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateConfig(editedConfig);
    setShowSettingsModal(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-slate-900 font-sans p-4 sm:p-8 flex flex-col items-center selection:bg-black selection:text-yellow-300 relative overflow-x-hidden">
      
      {/* ========================================================= */}
      {/* PHASE 1: WELCOME SLIDER WINDOW (Swipe Up Overlay)          */}
      {/* ========================================================= */}
      <AnimatePresence>
        {!isWelcomed && (
          <motion.div
            key="welcome_screen"
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%', filter: 'blur(10px)' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#FFFBEB] flex flex-col items-center justify-between p-6 overflow-y-auto"
          >
            {/* Top Brand Tag */}
            <div className="w-full max-w-md flex items-center justify-between pt-2">
              <div className="flex items-center gap-3 bg-white border-3 border-black px-4 py-2 rounded-2xl shadow-[4px_4px_0px_#000]">
                <img src={businessConfig.logoUrl} alt={businessConfig.name} className="w-8 h-8 rounded-lg object-cover border border-black" />
                <span className="font-extrabold text-xs text-black uppercase tracking-tight">{businessConfig.name}</span>
              </div>
              <span className="bg-yellow-300 text-black border-2 border-black font-black text-[10px] uppercase px-3 py-1 rounded-full shadow-[2px_2px_0px_#000]">
                Welcome
              </span>
            </div>

            {/* Character Phase 1: Welcome Pose */}
            <div className="w-full max-w-md my-auto flex flex-col items-center justify-center py-6">
              <CharacterAvatar
                pose="welcome"
                mascotConfig={businessConfig.mascotConfig}
                speechBubbleText={`Hey! Loved visiting ${businessConfig.name}? Let's get your review posted in 10 seconds.`}
              />
            </div>

            {/* Interactive Swipe-Up Control & Handle */}
            <div className="w-full max-w-md flex flex-col items-center gap-3 pb-6">
              <motion.div
                drag="y"
                dragConstraints={{ top: -150, bottom: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.y < -50 || info.velocity.y < -200) {
                    setIsWelcomed(true);
                  }
                }}
                className="w-full cursor-grab active:cursor-grabbing flex flex-col items-center"
              >
                {/* Floating Chevron Animation */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                  className="flex flex-col items-center text-black mb-2"
                >
                  <ChevronUp className="w-8 h-8 stroke-[3]" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">
                    Swipe Up To Begin
                  </span>
                </motion.div>

                {/* Main Swipe Up Interactive Button */}
                <button
                  type="button"
                  onClick={() => setIsWelcomed(true)}
                  className="w-full py-4 px-6 bg-yellow-300 hover:bg-yellow-400 border-3 border-black rounded-2xl font-black text-sm uppercase tracking-wider text-black shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <ArrowUp className="w-5 h-5 stroke-[3] animate-bounce" />
                  SWIPE UP TO START
                  <ArrowUp className="w-5 h-5 stroke-[3] animate-bounce" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Header Bar */}
      <motion.header
        initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full max-w-xl flex items-center justify-between gap-3 mb-6 bg-white border-3 border-black p-4 rounded-2xl shadow-[5px_5px_0px_#000]"
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-yellow-300 border-2 border-black rounded-xl overflow-hidden shrink-0 shadow-[2px_2px_0px_#000]">
            <img src={businessConfig.logoUrl} alt={businessConfig.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg sm:text-xl text-black tracking-tight leading-none">
              {businessConfig.name}
            </h1>
            <p className="text-xs font-semibold text-slate-700 flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-amber-600" />
              {businessConfig.category}
            </p>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsWelcomed(false)}
            className="p-2.5 bg-yellow-200 hover:bg-yellow-300 border-2 border-black rounded-xl text-black font-extrabold text-xs shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all flex items-center gap-1"
            title="Replay Welcome Slider Page"
          >
            <Smile className="w-4 h-4" />
            <span className="hidden sm:inline">Welcome Screen</span>
          </button>
          <button
            onClick={() => setShowQRModal(true)}
            className="p-2.5 bg-cyan-200 hover:bg-cyan-300 border-2 border-black rounded-xl text-black font-bold shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            title="View Table QR Code"
          >
            <QrCode className="w-5 h-5" />
          </button>
          <button
            onClick={() => setShowSettingsModal(true)}
            className="p-2.5 bg-purple-200 hover:bg-purple-300 border-2 border-black rounded-xl text-black font-bold shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            title="Edit Business Settings"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </motion.header>

      {/* Main One-Page Generator Card */}
      <motion.main
        initial={{ opacity: 0, scale: 0.96, filter: 'blur(12px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
        className="w-full max-w-xl bg-white border-3 border-black rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0px_#000] space-y-6"
      >
        {/* Soft Clean Header */}
        <div className="text-center pb-1">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Share Your Experience
          </h2>
          <p className="text-xs text-slate-600 font-medium mt-1">
            Pick your rating & highlights below to craft your personalized review.
          </p>
        </div>

        {/* ========================================================= */}
        {/* CHARACTER INTERACTIVE PHASES 2 & 3                        */}
        {/* Phase 2: pose="pointing" before rating                    */}
        {/* Phase 3: pose="waving" after customer gives rating        */}
        {/* ========================================================= */}
        <div className="bg-[#FFFBEB] border-2 border-black p-4 rounded-2xl shadow-[4px_4px_0px_#000] flex flex-col items-center justify-center">
          <CharacterAvatar
            pose={hasRated ? 'waving' : 'pointing'}
            mascotConfig={businessConfig.mascotConfig}
            speechBubbleText={
              hasRated
                ? 'Awesome choice! 🌟 Tap your highlights below and click Generate!'
                : 'Select your star rating right here to get started! 👇'
            }
          />
        </div>

        {/* Step 1: Star Rating */}
        <div className="space-y-2">
          <label className="block text-xs font-black uppercase tracking-wider text-black">
            1. How was your experience?
          </label>
          <div className="flex items-center justify-center gap-2 bg-[#FFFBEB] border-2 border-black p-4 rounded-2xl shadow-[3px_3px_0px_#000]">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => {
                  setRating(star);
                  setHasRated(true); // Triggers Phase 3: Pose changes to waving!
                }}
                className={`p-2 rounded-xl border-2 border-black transition-all transform hover:scale-110 active:scale-95 cursor-pointer ${
                  star <= rating
                    ? 'bg-amber-400 text-black shadow-[2px_2px_0px_#000]'
                    : 'bg-white text-slate-300 hover:text-slate-400'
                }`}
              >
                <Star className={`w-7 h-7 sm:w-8 sm:h-8 ${star <= rating ? 'fill-black' : ''}`} />
              </button>
            ))}
          </div>
          <p className="text-center text-xs font-black text-amber-800">
            {rating === 5 ? '⭐ ⭐ ⭐ ⭐ ⭐ Outstanding!' : rating === 4 ? '👍 Very Good!' : 'Feedback welcome'}
          </p>
        </div>

        {/* Step 2: What did you enjoy? */}
        <div className="space-y-2">
          <label className="block text-xs font-black uppercase tracking-wider text-black">
            2. Tap what you enjoyed most:
          </label>
          <div className="flex flex-wrap gap-2">
            {businessConfig.dinerPresetTags.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-3.5 py-2 rounded-xl font-bold text-xs border-2 border-black transition-all ${
                    isSelected
                      ? 'bg-black text-yellow-300 shadow-[3px_3px_0px_#F59E0B]'
                      : 'bg-white text-black hover:bg-yellow-100 shadow-[2px_2px_0px_#000]'
                  }`}
                >
                  {isSelected ? '✓ ' : '+ '}
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Optional Custom Note */}
        <div className="space-y-1">
          <label className="block text-xs font-black uppercase tracking-wider text-black">
            3. Add any specific dish or server praise (Optional):
          </label>
          <input
            type="text"
            placeholder="e.g., Marco was a great server & wood-fired pizza was piping hot!"
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
            className="w-full bg-[#FFFBEB] border-2 border-black rounded-xl p-3 text-xs font-bold text-black placeholder-slate-500 focus:outline-none focus:bg-white shadow-[2px_2px_0px_#000]"
          />
        </div>

        {/* Generate Button */}
        <button
          type="button"
          onClick={handleGenerate}
          disabled={loading}
          className="w-full py-4 px-6 bg-lime-300 hover:bg-lime-400 border-3 border-black rounded-2xl font-black text-base text-black uppercase tracking-wider shadow-[5px_5px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          {loading ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin text-black" />
              Writing tailored reviews...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-black" />
              Generate Google Review Options
            </>
          )}
        </button>

        {/* Generated Review Recommendations Section */}
        <AnimatePresence>
          {generatedReviews.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, height: 'auto', filter: 'blur(0px)' }}
              exit={{ opacity: 0, height: 0, filter: 'blur(10px)' }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="space-y-4 pt-4 border-t-3 border-black"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1.5">
                  <ThumbsUp className="w-4 h-4 text-black" />
                  Select & Post to Google:
                </h3>
                <button
                  onClick={handleGenerate}
                  className="text-xs font-extrabold text-blue-700 hover:underline flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Regenerate
                </button>
              </div>

              <div className="space-y-3">
                {generatedReviews.map((rev, idx) => (
                  <motion.div
                    key={rev.id || idx}
                    initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                    className="bg-[#FFFBEB] border-2 border-black rounded-2xl p-4 shadow-[4px_4px_0px_#000] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-black text-xs text-black uppercase tracking-tight">
                        {rev.styleTitle}
                      </span>
                      <span className="bg-black text-yellow-300 font-extrabold text-[10px] px-2 py-0.5 rounded-md">
                        {rev.badge || rev.tone}
                      </span>
                    </div>

                    <p className="text-xs font-bold text-slate-900 bg-white border-2 border-black p-3 rounded-xl leading-relaxed italic">
                      "{rev.text}"
                    </p>

                    {/* Action Buttons: Copy & Open Google Review Link */}
                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyAndRedirect(rev.text, idx)}
                        className={`w-full py-3 px-4 rounded-xl font-black text-xs uppercase tracking-wider border-2 border-black flex items-center justify-center gap-2 shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all ${
                          copiedIndex === idx
                            ? 'bg-emerald-400 text-black'
                            : 'bg-yellow-300 hover:bg-yellow-400 text-black'
                        }`}
                      >
                        {copiedIndex === idx ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-black" />
                            Copied! Opening Google Reviews...
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <ExternalLink className="w-4 h-4" />
                            Copy & Redirect To Google Reviews
                          </>
                        )}
                      </button>

                      {onSimulateCustomerSubmit && (
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedIndex(idx);
                            onSimulateCustomerSubmit(rev.text, rating, selectedTags, 'Diner Guest');
                          }}
                          className="w-full py-2 px-3 rounded-xl font-extrabold text-[11px] uppercase tracking-wider bg-cyan-200 hover:bg-cyan-300 text-black border-2 border-black flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
                        >
                          {submittedIndex === idx ? (
                            <span className="text-black font-black flex items-center gap-1">
                              ✓ Posted to Inbox Dashboard!
                            </span>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" />
                              Simulate Customer Submission to Inbox
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.main>

      {/* Footer info */}
      <footer className="mt-8 text-center text-xs font-bold text-slate-600">
        Google Reviews AI Engine • {businessConfig.name}
      </footer>

      {/* Modal 1: Table QR Code Modal */}
      <AnimatePresence>
        {showQRModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              className="w-full max-w-sm bg-white border-3 border-black p-6 rounded-3xl shadow-[8px_8px_0px_#000] space-y-4 text-center relative"
            >
              <button
                onClick={() => setShowQRModal(false)}
                className="absolute top-4 right-4 p-1.5 bg-rose-200 border-2 border-black rounded-lg text-black font-bold"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="text-lg font-black uppercase text-black">Table QR Code</h3>
              <p className="text-xs font-bold text-slate-700">
                Print or place this QR code on dining tables. Scanning opens this 1-page review generator instantly!
              </p>

              <div className="bg-[#FFFBEB] border-2 border-black p-4 rounded-2xl inline-block shadow-[4px_4px_0px_#000]">
                <QRCodeSVG
                  value={window.location.href}
                  size={180}
                  bgColor="#FFFBEB"
                  fgColor="#000000"
                  logoUrl={businessConfig.logoUrl}
                />
              </div>

              <button
                onClick={() => window.print()}
                className="w-full py-2.5 bg-cyan-300 border-2 border-black rounded-xl font-black text-xs uppercase shadow-[3px_3px_0px_#000]"
              >
                Print Table QR Stand
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal 2: Business Link & Settings Modal */}
      <AnimatePresence>
        {showSettingsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              className="w-full max-w-md bg-white border-3 border-black p-6 rounded-3xl shadow-[8px_8px_0px_#000] space-y-4 relative"
            >
              <button
                onClick={() => setShowSettingsModal(false)}
                className="absolute top-4 right-4 p-1.5 bg-rose-200 border-2 border-black rounded-lg text-black font-bold"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="text-lg font-black uppercase text-black">Business Settings</h3>
              <p className="text-xs font-bold text-slate-700">
                Configure your business name and target Google Maps review URL where diners will be redirected.
              </p>

              <form onSubmit={handleSaveSettings} className="space-y-3 text-xs font-bold text-black max-h-[70vh] overflow-y-auto pr-1">
                <div>
                  <label className="block mb-1 uppercase">Business Name:</label>
                  <input
                    type="text"
                    value={editedConfig.name}
                    onChange={(e) => setEditedConfig({ ...editedConfig, name: e.target.value })}
                    className="w-full bg-[#FFFBEB] border-2 border-black rounded-xl p-2.5 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block mb-1 uppercase">Category / Specialty:</label>
                  <input
                    type="text"
                    value={editedConfig.category}
                    onChange={(e) => setEditedConfig({ ...editedConfig, category: e.target.value })}
                    className="w-full bg-[#FFFBEB] border-2 border-black rounded-xl p-2.5 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block mb-1 uppercase">Google Place ID (placeid):</label>
                  <input
                    type="text"
                    value={editedConfig.googlePlaceId || ''}
                    onChange={(e) => setEditedConfig({ ...editedConfig, googlePlaceId: e.target.value })}
                    className="w-full bg-[#FFFBEB] border-2 border-black rounded-xl p-2.5 focus:outline-none"
                    placeholder="e.g. ChIJN1t_tDeuEmsRUsoyG83frY4"
                  />
                </div>

                <div>
                  <label className="block mb-1 uppercase">Google Review Redirect URL:</label>
                  <input
                    type="text"
                    value={editedConfig.googlePlaceUrl}
                    onChange={(e) => setEditedConfig({ ...editedConfig, googlePlaceUrl: e.target.value })}
                    className="w-full bg-[#FFFBEB] border-2 border-black rounded-xl p-2.5 focus:outline-none"
                    placeholder="https://search.google.com/local/writereview?placeid=..."
                  />
                </div>

                <div className="pt-2 border-t-2 border-black space-y-2">
                  <span className="block text-xs font-black uppercase text-purple-900">
                    Mascot Image Swapping (PNG URLs):
                  </span>
                  <div>
                    <label className="block mb-0.5 text-[10px] uppercase text-slate-700">1. Welcome Pose PNG URL:</label>
                    <input
                      type="text"
                      value={editedConfig.mascotConfig?.welcomeUrl || ''}
                      onChange={(e) =>
                        setEditedConfig({
                          ...editedConfig,
                          mascotConfig: {
                            ...editedConfig.mascotConfig,
                            welcomeUrl: e.target.value,
                          },
                        })
                      }
                      className="w-full bg-[#FFFBEB] border-2 border-black rounded-xl p-2 focus:outline-none text-[11px]"
                      placeholder="e.g., https://.../welcome.png or /mascot_welcome.png"
                    />
                  </div>
                  <div>
                    <label className="block mb-0.5 text-[10px] uppercase text-slate-700">2. Pointing Pose PNG URL:</label>
                    <input
                      type="text"
                      value={editedConfig.mascotConfig?.pointingUrl || ''}
                      onChange={(e) =>
                        setEditedConfig({
                          ...editedConfig,
                          mascotConfig: {
                            ...editedConfig.mascotConfig,
                            pointingUrl: e.target.value,
                          },
                        })
                      }
                      className="w-full bg-[#FFFBEB] border-2 border-black rounded-xl p-2 focus:outline-none text-[11px]"
                      placeholder="e.g., https://.../pointing.png or /mascot_pointing.png"
                    />
                  </div>
                  <div>
                    <label className="block mb-0.5 text-[10px] uppercase text-slate-700">3. Waving Pose PNG URL:</label>
                    <input
                      type="text"
                      value={editedConfig.mascotConfig?.wavingUrl || ''}
                      onChange={(e) =>
                        setEditedConfig({
                          ...editedConfig,
                          mascotConfig: {
                            ...editedConfig.mascotConfig,
                            wavingUrl: e.target.value,
                          },
                        })
                      }
                      className="w-full bg-[#FFFBEB] border-2 border-black rounded-xl p-2 focus:outline-none text-[11px]"
                      placeholder="e.g., https://.../waving.png or /mascot_waving.png"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-purple-300 hover:bg-purple-400 border-2 border-black rounded-xl font-black text-xs uppercase shadow-[3px_3px_0px_#000] mt-2 cursor-pointer"
                >
                  Save Changes
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
