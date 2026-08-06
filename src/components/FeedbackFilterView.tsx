import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, AlertOctagon, CheckCircle2, Search, Sparkles, Filter, RefreshCw, ThumbsUp, XCircle, Info } from 'lucide-react';

export const FeedbackFilterView: React.FC = () => {
  const [testText, setTestText] = useState<string>(
    'Great pizza and fast service! However, our table was a bit close to the entrance draft.'
  );
  const [testAuthor, setTestAuthor] = useState<string>('Alex Rivera');
  const [loading, setLoading] = useState<boolean>(false);
  const [analysis, setAnalysis] = useState<{
    isAuthentic: boolean;
    isSpamOrFake: boolean;
    isInappropriate: boolean;
    safetyStatus: string;
    actionRecommended: string;
    explanation: string;
    confidenceScore: number;
  } | null>({
    isAuthentic: true,
    isSpamOrFake: false,
    isInappropriate: false,
    safetyStatus: 'Clean & Verified',
    actionRecommended: 'Publish to Google Reviews',
    explanation: 'Review exhibits normal customer phrasing, specific meal detail, and balanced constructive feedback without spam markers.',
    confidenceScore: 98,
  });

  const sampleScenarios = [
    {
      label: 'Authentic 5-Star Review',
      author: 'Sarah M.',
      text: 'Loved the wood-fired truffle pizza and homemade tiramisu! Marco was an awesome server. Will return!',
    },
    {
      label: 'Suspected Fake / Spam Link',
      author: 'CryptoBot99',
      text: 'Earn $500 daily easily! Click here http://bit.ly/spam-link for free discount codes on pizza!',
    },
    {
      label: 'Competitor / Abusive Attack',
      author: 'Anonymous User',
      text: 'THIS PLACE IS TERRIBLE NEVER EAT HERE SHUT THEM DOWN IMMEDIATELY DISGUSTING FOOD!!!',
    },
    {
      label: 'Constructive 3-Star Feedback',
      author: 'David K.',
      text: 'Food was delicious but waited 35 minutes for our table despite having a reservation.',
    },
  ];

  const handleRunFilter = async () => {
    if (!testText.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/filter-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviewText: testText, reviewerName: testAuthor }),
      });
      const data = await res.json();
      if (data.analysis) {
        setAnalysis(data.analysis);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 text-teal-400 border border-teal-500/20 text-xs rounded-full font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            AI Guardrail Engine
          </div>
          <h2 className="text-xl font-bold text-white">Customer Feedback Filtering</h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Automatically detect and flag fake reviews, spam URLs, competitor attacks, and inappropriate language before they affect your Google Business rating.
          </p>
        </div>

        <div className="bg-slate-800 border border-slate-700/80 px-4 py-3 rounded-xl flex items-center gap-3">
          <div className="text-right">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Active Filter Mode</div>
            <div className="text-xs font-bold text-emerald-400">Automatic Real-Time Guard</div>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
        </div>
      </div>

      {/* Main Sandbox Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Input & Preset Test Column */}
        <div className="lg:col-col-span-7 lg:col-span-7 bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-5">
          <h3 className="text-sm font-bold text-white flex items-center justify-between">
            <span>Test Review Text Sandbox</span>
            <span className="text-xs font-normal text-slate-400">Gemini AI Moderation</span>
          </h3>

          {/* Quick Presets */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2">Load Preset Test Sample:</label>
            <div className="grid grid-cols-2 gap-2">
              {sampleScenarios.map((scen, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setTestText(scen.text);
                    setTestAuthor(scen.author);
                  }}
                  className="text-left text-xs bg-slate-800 hover:bg-slate-700/80 border border-slate-700 p-2.5 rounded-xl text-slate-200 transition-colors"
                >
                  <div className="font-semibold text-teal-300 text-[11px]">{scen.label}</div>
                  <div className="text-[10px] text-slate-400 truncate mt-0.5">"{scen.text}"</div>
                </button>
              ))}
            </div>
          </div>

          {/* Author Name Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Reviewer Name / Handle:</label>
            <input
              type="text"
              value={testAuthor}
              onChange={(e) => setTestAuthor(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          {/* Textarea */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Review Content:</label>
            <textarea
              rows={4}
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 leading-relaxed"
              placeholder="Paste or type review text to scan..."
            />
          </div>

          {/* Action Button */}
          <button
            type="button"
            onClick={handleRunFilter}
            disabled={loading}
            className="w-full py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-teal-500/20 cursor-pointer"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Scanning Review Text...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Run AI Moderation Scan
              </>
            )}
          </button>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              AI Moderation Report
            </h3>

            {analysis ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                className="space-y-4"
              >
                {/* Status Badge */}
                <div
                  className={`p-4 rounded-xl border ${
                    analysis.safetyStatus.toLowerCase().includes('clean')
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {analysis.safetyStatus.toLowerCase().includes('clean') ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <AlertOctagon className="w-5 h-5 text-rose-400" />
                      )}
                      <span className="font-bold text-sm">{analysis.safetyStatus}</span>
                    </div>
                    <span className="text-xs bg-slate-950/60 px-2 py-0.5 rounded font-mono font-semibold">
                      {analysis.confidenceScore}% Confidence
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                    {analysis.explanation}
                  </p>
                </div>

                {/* Flags Breakdown */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
                    <span className="text-slate-400 block text-[11px]">Spam / Fake Marker</span>
                    <span className={`font-bold mt-1 block ${analysis.isSpamOrFake ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {analysis.isSpamOrFake ? '⚠️ Flagged as Spam' : '✓ Clean / Passed'}
                    </span>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
                    <span className="text-slate-400 block text-[11px]">Inappropriate Language</span>
                    <span className={`font-bold mt-1 block ${analysis.isInappropriate ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {analysis.isInappropriate ? '⚠️ Language Flagged' : '✓ Safe Content'}
                    </span>
                  </div>
                </div>

                {/* Recommended Action */}
                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl space-y-1">
                  <div className="text-[11px] uppercase text-slate-400 font-semibold">Action Recommended</div>
                  <div className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-teal-400" />
                    {analysis.actionRecommended}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="text-center py-12 text-slate-500 text-xs">
                Click "Run AI Moderation Scan" to evaluate the review text.
              </div>
            )}
          </div>

          <div className="p-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-[11px] text-slate-400 leading-normal">
            💡 <strong>Funnel Protection:</strong> Reviews flagged with inappropriate content or suspected fake markers are automatically held in your inbox for manual owner review.
          </div>
        </div>

      </div>
    </div>
  );
};
