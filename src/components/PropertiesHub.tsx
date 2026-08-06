import React from 'react';
import { motion } from 'motion/react';
import {
  MessageSquareText, Filter, QrCode, BarChart3, ShieldCheck, Bell, ArrowRight, Sparkles
} from 'lucide-react';

export type FeatureTabKey =
  | 'reply_generator'
  | 'smart_funnel'
  | 'qr_booster'
  | 'analytics'
  | 'feedback_filtering'
  | 'monitoring';

interface PropertiesHubProps {
  activeTab: FeatureTabKey;
  onSelectFeature: (key: FeatureTabKey) => void;
}

export const PropertiesHub: React.FC<PropertiesHubProps> = ({
  activeTab,
  onSelectFeature,
}) => {
  const capabilities = [
    {
      id: 'reply_generator' as FeatureTabKey,
      icon: MessageSquareText,
      title: 'AI Review Reply Generator',
      description: 'Generate personalized, human-like replies to every review in seconds.',
      badge: 'Interactive AI Studio',
    },
    {
      id: 'smart_funnel' as FeatureTabKey,
      icon: Filter,
      title: 'Smart Review Funnel',
      description: 'Automatically guide happy customers to leave 5-star reviews with Neubrutalist AI recommendations.',
      badge: 'Neubrutalist UI',
    },
    {
      id: 'qr_booster' as FeatureTabKey,
      icon: QrCode,
      title: 'QR Code Review Booster',
      description: 'Print QR codes that link directly to your Google review page.',
      badge: 'Print Stand Ready',
    },
    {
      id: 'analytics' as FeatureTabKey,
      icon: BarChart3,
      title: 'Google Review Analytics',
      description: 'Track rating trends, sentiment, and competitor benchmarks.',
      badge: 'Live Trend Tracking',
    },
    {
      id: 'feedback_filtering' as FeatureTabKey,
      icon: ShieldCheck,
      title: 'Customer Feedback Filtering',
      description: 'Detect and flag fake or inappropriate reviews automatically.',
      badge: 'AI Spam & Guardrail',
    },
    {
      id: 'monitoring' as FeatureTabKey,
      icon: Bell,
      title: 'Reputation Monitoring',
      description: 'Get alerts for new reviews and mentions across the web.',
      badge: '24/7 Channel Alerts',
    },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0F172A]/80 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-md">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-500/10 text-teal-400 border border-teal-500/20 text-xs font-semibold rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Full Review Automation Suite
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            6 Core Platform Capabilities
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Click any feature card below to launch its live interactive tool and see Gemini AI automation in action.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3.5 py-2 bg-slate-900 border border-slate-800 rounded-xl text-right">
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Google Business Status</span>
            <span className="text-xs font-bold text-emerald-400 flex items-center justify-end gap-1">
              ✓ Fully Synchronized
            </span>
          </div>
        </div>
      </div>

      {/* 6 Properties Grid - Replicating Image layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {capabilities.map((cap, index) => {
          const IconComp = cap.icon;
          const isSelected = activeTab === cap.id;

          return (
            <motion.div
              key={cap.id}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              onClick={() => onSelectFeature(cap.id)}
              className={`group relative cursor-pointer p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between min-h-[200px] ${
                isSelected
                  ? 'bg-[#0F172A] border-teal-500 shadow-[0_0_25px_rgba(20,184,166,0.25)] scale-[1.02]'
                  : 'bg-[#0B0F17] hover:bg-[#0F172A]/90 border-slate-800/90 hover:border-teal-500/50 hover:shadow-[0_0_20px_rgba(20,184,166,0.15)]'
              }`}
            >
              <div>
                {/* Top Icon Box */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all duration-300">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md group-hover:border-teal-500/30 group-hover:text-teal-300 transition-colors">
                    {cap.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-white group-hover:text-teal-300 transition-colors">
                  {cap.title}
                </h3>

                {/* Description - Verbatim from user image */}
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {cap.description}
                </p>
              </div>

              {/* Bottom Action Prompt */}
              <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-teal-400 group-hover:translate-x-1 transition-transform">
                <span>{isSelected ? 'Currently Viewing Live' : 'Launch Feature Tool'}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
