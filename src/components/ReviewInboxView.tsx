import React, { useState } from 'react';
import {
  Star, Sparkles, MessageSquareText, CheckCircle2, Clock,
  Send, AlertTriangle, QrCode, Filter, RefreshCw, ChevronDown, ChevronUp, Edit3
} from 'lucide-react';
import { Review, BusinessConfig } from '../types';

interface ReviewInboxViewProps {
  reviews: Review[];
  businessConfig: BusinessConfig;
  onApproveResponse: (reviewId: string, text: string) => void;
  onScheduleResponse: (reviewId: string, text: string, delayMinutes: number) => void;
}

export const ReviewInboxView: React.FC<ReviewInboxViewProps> = ({
  reviews,
  businessConfig,
  onApproveResponse,
  onScheduleResponse,
}) => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'scheduled' | 'responded' | 'diner_qr' | 'low_rating'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(reviews[0]?.id || null);
  
  // State for AI generated response options per review
  const [loadingAiId, setLoadingAiId] = useState<string | null>(null);
  const [aiResponsesMap, setAiResponsesMap] = useState<Record<string, { title: string; text: string; tone: string }[]>>({});
  const [selectedResponseText, setSelectedResponseText] = useState<Record<string, string>>({});

  const filteredReviews = reviews.filter((r) => {
    if (filter === 'pending') return r.status === 'pending_approval';
    if (filter === 'scheduled') return r.status === 'scheduled';
    if (filter === 'responded') return r.status === 'responded';
    if (filter === 'diner_qr') return r.viaDinerQR;
    if (filter === 'low_rating') return r.rating <= 3;
    return true;
  });

  const handleGenerateAiResponse = async (review: Review) => {
    setLoadingAiId(review.id);
    try {
      const res = await fetch('/api/analyze-and-respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reviewText: review.text,
          rating: review.rating,
          authorName: review.authorName,
        }),
      });

      const json = await res.json();
      if (json.data && json.data.responses) {
        setAiResponsesMap((prev) => ({ ...prev, [review.id]: json.data.responses }));
        setSelectedResponseText((prev) => ({ ...prev, [review.id]: json.data.responses[0]?.text || '' }));
      }
    } catch (err) {
      console.error(err);
      // Fallback response options
      const fallback = [
        {
          title: 'Warm & Grateful',
          text: `Thank you so much ${review.authorName}! We are thrilled you had a great time at ${businessConfig.name}. Hope to welcome you back soon!`,
          tone: 'Friendly'
        },
        {
          title: 'SEO-Rich Response',
          text: `Thank you ${review.authorName} for visiting ${businessConfig.name}! We pride ourselves on serving top quality food in downtown. Looking forward to your next visit!`,
          tone: 'Professional & SEO'
        }
      ];
      setAiResponsesMap((prev) => ({ ...prev, [review.id]: fallback }));
      setSelectedResponseText((prev) => ({ ...prev, [review.id]: fallback[0].text }));
    } finally {
      setLoadingAiId(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header & Filter Tabs */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Google Reviews Inbox
            <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs px-2.5 py-0.5 rounded-full font-medium">
              {reviews.length} total
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            AI-powered sentiment analysis and automated response scheduler for timely customer engagement.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60 text-xs">
          {[
            { key: 'all', label: 'All Reviews' },
            { key: 'pending', label: 'Pending Approval' },
            { key: 'scheduled', label: 'Scheduled' },
            { key: 'responded', label: 'Responded' },
            { key: 'diner_qr', label: '📱 Diner QR' },
            { key: 'low_rating', label: '⚠️ Low Ratings' },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as any)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                filter === f.key
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Review List */}
      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-2">
            <MessageSquareText className="w-10 h-10 mx-auto text-slate-600" />
            <p className="text-sm font-semibold text-slate-200">No reviews found in this filter.</p>
            <p className="text-xs text-slate-500">Try switching filters or click "Simulate Review" in the top bar to test incoming feedback!</p>
          </div>
        ) : (
          filteredReviews.map((rev) => {
            const isExpanded = expandedId === rev.id;
            const aiOptions = aiResponsesMap[rev.id] || [];

            return (
              <div
                key={rev.id}
                className={`bg-slate-900 border rounded-2xl transition-all overflow-hidden ${
                  rev.rating <= 2
                    ? 'border-red-500/30'
                    : rev.status === 'pending_approval'
                    ? 'border-amber-500/30'
                    : 'border-slate-800'
                }`}
              >
                {/* Review Header Bar */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : rev.id)}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <img
                      src={rev.authorAvatar}
                      alt={rev.authorName}
                      className="w-10 h-10 rounded-full border border-slate-700 object-cover shrink-0"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-white text-sm">{rev.authorName}</span>
                        
                        {/* Rating Stars */}
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`w-3.5 h-3.5 ${
                                s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                              }`}
                            />
                          ))}
                        </div>

                        {/* Diner QR Badge */}
                        {rev.viaDinerQR && (
                          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                            <QrCode className="w-3 h-3" />
                            Diner QR Post
                          </span>
                        )}

                        {/* Sentiment Badge */}
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                            rev.sentiment.category === 'Positive'
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                              : rev.sentiment.category === 'Negative'
                              ? 'bg-red-500/10 text-red-400 border-red-500/20'
                              : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                          }`}
                        >
                          {rev.sentiment.category} ({rev.sentiment.score}/100)
                        </span>
                      </div>

                      <p className="text-xs text-slate-300 mt-1 line-clamp-2">"{rev.text}"</p>
                    </div>
                  </div>

                  {/* Status Indicator & Accordion Toggle */}
                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                    {rev.status === 'responded' && (
                      <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-medium px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                        Responded
                      </span>
                    )}

                    {rev.status === 'scheduled' && (
                      <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-medium px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        Scheduled
                      </span>
                    )}

                    {rev.status === 'pending_approval' && (
                      <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                        Needs Response
                      </span>
                    )}

                    <button className="text-slate-400 hover:text-white p-1">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Detail & AI Response Engine */}
                {isExpanded && (
                  <div className="p-5 pt-0 border-t border-slate-800/80 bg-slate-950/40 space-y-4">
                    
                    {/* Extracted Sentiment Keywords */}
                    <div className="pt-4 flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-slate-400 font-medium">Extracted Topics:</span>
                      {rev.sentiment.keywords.map((kw, i) => (
                        <span key={i} className="bg-slate-800 border border-slate-700 text-slate-300 px-2.5 py-0.5 rounded-full text-[11px]">
                          #{kw}
                        </span>
                      ))}
                    </div>

                    {/* Existing Owner Response if published */}
                    {rev.ownerResponse && (
                      <div className="bg-blue-950/30 border border-blue-800/40 rounded-xl p-4 space-y-1">
                        <div className="flex items-center justify-between text-xs font-bold text-blue-400">
                          <span>Owner Response ({businessConfig.name})</span>
                          <span className="text-slate-400 font-normal text-[11px]">
                            {rev.respondedAt ? new Date(rev.respondedAt).toLocaleTimeString() : 'Published'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-200">{rev.ownerResponse}</p>
                      </div>
                    )}

                    {/* AI Response Drafting Console */}
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                          AI Sentiment Response Generator
                        </h4>

                        <button
                          type="button"
                          onClick={() => handleGenerateAiResponse(rev)}
                          disabled={loadingAiId === rev.id}
                          className="px-3 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors"
                        >
                          {loadingAiId === rev.id ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                              Analyzing Sentiment...
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3.5 h-3.5" />
                              {aiOptions.length > 0 ? 'Regenerate AI Options' : 'Draft Response Options'}
                            </>
                          )}
                        </button>
                      </div>

                      {/* Display AI Candidate Options if generated */}
                      {aiOptions.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {aiOptions.map((opt, idx) => (
                            <div
                              key={idx}
                              onClick={() => setSelectedResponseText((prev) => ({ ...prev, [rev.id]: opt.text }))}
                              className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                                selectedResponseText[rev.id] === opt.text
                                  ? 'bg-blue-900/40 border-blue-500 text-white shadow-md'
                                  : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-slate-600'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="font-bold text-amber-300">{opt.title}</span>
                                <span className="text-[10px] text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded">
                                  {opt.tone}
                                </span>
                              </div>
                              <p className="line-clamp-3 text-slate-200">{opt.text}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Custom Edit Textarea */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-[11px] text-slate-400 flex items-center gap-1">
                            <Edit3 className="w-3 h-3" /> Edit Response Message Before Posting:
                          </label>
                        </div>
                        <textarea
                          rows={3}
                          value={selectedResponseText[rev.id] ?? rev.ownerResponse ?? ''}
                          onChange={(e) => setSelectedResponseText({ ...selectedResponseText, [rev.id]: e.target.value })}
                          placeholder="Select an AI draft above or write your custom reply..."
                          className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => onScheduleResponse(rev.id, selectedResponseText[rev.id] || '', 60)}
                          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                        >
                          <Clock className="w-3.5 h-3.5 text-amber-400" />
                          Schedule Publication (1 hr)
                        </button>

                        <button
                          type="button"
                          onClick={() => onApproveResponse(rev.id, selectedResponseText[rev.id] || '')}
                          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md transition-colors"
                        >
                          <Send className="w-3.5 h-3.5" />
                          Post Response Now
                        </button>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
