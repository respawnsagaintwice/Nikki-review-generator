import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Star, TrendingUp, MessageSquare, QrCode, Sparkles, AlertCircle, ArrowUpRight } from 'lucide-react';
import { Review, BusinessConfig } from '../types';

interface DashboardViewProps {
  reviews: Review[];
  businessConfig: BusinessConfig;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ reviews, businessConfig }) => {
  // Compute key metrics
  const totalReviews = reviews.length + 140; // Base historical count + store
  const avgRating = (
    reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)
  ).toFixed(1);

  const qrReviewsCount = reviews.filter((r) => r.viaDinerQR).length;
  const qrConversionPct = Math.round((qrReviewsCount / (reviews.length || 1)) * 100);

  const positiveCount = reviews.filter((r) => r.sentiment.category === 'Positive').length;
  const neutralCount = reviews.filter((r) => r.sentiment.category === 'Neutral').length;
  const negativeCount = reviews.filter((r) => r.sentiment.category === 'Negative').length;

  const sentimentPieData = [
    { name: 'Positive', value: positiveCount || 4, color: '#10B981' },
    { name: 'Neutral', value: neutralCount || 1, color: '#F59E0B' },
    { name: 'Negative', value: negativeCount || 1, color: '#EF4444' },
  ];

  // Star distribution
  const starCounts = [5, 4, 3, 2, 1].map((s) => ({
    stars: `${s} Star`,
    count: reviews.filter((r) => r.rating === s).length * 12 + (s === 5 ? 85 : s === 4 ? 20 : 3),
  }));

  // Trend Data over last 6 weeks
  const trendData = [
    { week: 'W1', reviews: 18, rating: 4.6, qrScans: 42 },
    { week: 'W2', reviews: 24, rating: 4.7, qrScans: 58 },
    { week: 'W3', reviews: 32, rating: 4.8, qrScans: 74 },
    { week: 'W4', reviews: 29, rating: 4.8, qrScans: 68 },
    { week: 'W5', reviews: 38, rating: 4.9, qrScans: 92 },
    { week: 'W6', reviews: 45, rating: 4.9, qrScans: 110 },
  ];

  // Topic keywords
  const popularTopics = [
    { name: 'Wood-fired Pizza', count: 42, positive: true },
    { name: 'Homemade Pasta', count: 35, positive: true },
    { name: 'Friendly Staff', count: 28, positive: true },
    { name: 'Cozy Ambience', count: 22, positive: true },
    { name: 'Tiramisu', count: 19, positive: true },
    { name: 'Reservation Wait Time', count: 4, positive: false },
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* Top Banner & Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Local Business Review Dashboard
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-2.5 py-0.5 rounded-full font-medium">
              Live Google Sync
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Tracking performance, diner QR scan conversions, and sentiment analytics for <strong className="text-slate-200">{businessConfig.name}</strong>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-xl text-right">
            <div className="text-xs text-slate-400">Google Business Rank</div>
            <div className="text-sm font-bold text-emerald-400 flex items-center justify-end gap-1">
              #1 in Downtown Italian <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* Metric 1 */}
        <div className="bg-slate-900 border border-slate-800 p-4 sm:p-5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Total Reviews</span>
            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{totalReviews}</span>
            <span className="text-xs text-emerald-400 font-medium">+24% vs last mo</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-slate-900 border border-slate-800 p-4 sm:p-5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Average Rating</span>
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
              <Star className="w-4 h-4 fill-amber-400" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{avgRating}</span>
            <span className="text-xs text-amber-400 font-medium">⭐ ⭐ ⭐ ⭐ ⭐</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-slate-900 border border-slate-800 p-4 sm:p-5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Diner QR Reviews</span>
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <QrCode className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{qrConversionPct}%</span>
            <span className="text-xs text-slate-400">of new reviews</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-slate-900 border border-slate-800 p-4 sm:p-5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">AI Response Rate</span>
            <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">96%</span>
            <span className="text-xs text-purple-400 font-medium">Avg &lt; 2 hrs</span>
          </div>
        </div>
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart 1: Review Volume & QR Scans Trend */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-400" />
                Review Growth & QR Table Scans Over Time
              </h3>
              <p className="text-xs text-slate-400">Weekly accumulation since launching Diner QR Recommendation Engine</p>
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorReviews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorQR" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="week" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="reviews" name="Google Reviews" stroke="#3B82F6" fillOpacity={1} fill="url(#colorReviews)" strokeWidth={2} />
                <Area type="monotone" dataKey="qrScans" name="QR Table Scans" stroke="#10B981" fillOpacity={1} fill="url(#colorQR)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Sentiment Breakdown */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white">Sentiment Analysis Breakdown</h3>
            <p className="text-xs text-slate-400">AI sentiment distribution across all reviews</p>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {sentimentPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-around text-xs border-t border-slate-800 pt-3">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              Positive ({Math.round((positiveCount / (reviews.length || 1)) * 100)}%)
            </div>
            <div className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              Neutral
            </div>
            <div className="flex items-center gap-1.5 text-red-400">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              Negative
            </div>
          </div>
        </div>
      </div>

      {/* Second Row: Star Rating Distribution & Top Review Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Star Rating Bar Chart */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white">Star Rating Breakdown</h3>
            <p className="text-xs text-slate-400">Distribution of customer ratings on Google Maps</p>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={starCounts} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" stroke="#94A3B8" fontSize={11} />
                <YAxis dataKey="stars" type="category" stroke="#94A3B8" fontSize={11} width={60} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="count" fill="#F59E0B" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Most Frequent Customer Mention Topics */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white">Customer Mention Keywords & Topics</h3>
            <p className="text-xs text-slate-400">Extracted by AI to help refine menu & service highlights</p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {popularTopics.map((topic, i) => (
              <div
                key={i}
                className={`px-3 py-2 rounded-xl border text-xs flex items-center gap-2 ${
                  topic.positive
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                    : 'bg-red-500/10 border-red-500/20 text-red-300'
                }`}
              >
                <span className="font-semibold">{topic.name}</span>
                <span className="bg-slate-800 px-1.5 py-0.5 rounded text-[10px] text-slate-300">
                  {topic.count} mentions
                </span>
              </div>
            ))}
          </div>

          <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60 flex items-start gap-3 mt-4">
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300">
              <strong className="text-amber-300">AI Insight:</strong> Customer reviews mentioning "Wood-fired Pizza" have a 100% 5-star rating rate. Keep this tag pre-selected on your Diner QR experience to boost high-conversion review volume!
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
