import React from 'react';
import {
  Grid, MessageSquareText, Filter, QrCode, BarChart3, ShieldCheck, Bell, Settings, Sparkles
} from 'lucide-react';
import { BusinessConfig } from '../types';

export type FeatureTabKey =
  | 'hub'
  | 'reply_generator'
  | 'smart_funnel'
  | 'qr_booster'
  | 'analytics'
  | 'feedback_filtering'
  | 'monitoring'
  | 'settings';

interface NavbarProps {
  activeTab: FeatureTabKey;
  setActiveTab: (tab: FeatureTabKey) => void;
  businessConfig: BusinessConfig;
  pendingCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  businessConfig,
  pendingCount,
}) => {
  const navItems = [
    { key: 'smart_funnel' as FeatureTabKey, label: '⚡ Comment Generator (Neubrutalist)', icon: Filter, highlight: true },
    { key: 'hub' as FeatureTabKey, label: '6 Properties Hub', icon: Grid },
    { key: 'reply_generator' as FeatureTabKey, label: 'AI Review Reply', icon: MessageSquareText, badge: pendingCount > 0 ? pendingCount : null },
    { key: 'qr_booster' as FeatureTabKey, label: 'QR Booster', icon: QrCode },
    { key: 'analytics' as FeatureTabKey, label: 'Analytics', icon: BarChart3 },
    { key: 'feedback_filtering' as FeatureTabKey, label: 'Feedback Guard', icon: ShieldCheck },
    { key: 'monitoring' as FeatureTabKey, label: 'Monitoring', icon: Bell },
  ];

  return (
    <header className="bg-[#0B0F17] border-b border-slate-800 text-slate-100 sticky top-0 z-40 shadow-lg backdrop-blur-lg bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Business Brand & Title */}
          <div
            onClick={() => setActiveTab('hub')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-700 bg-slate-800 flex items-center justify-center shrink-0 group-hover:border-teal-500 transition-colors">
              <img src={businessConfig.logoUrl} alt={businessConfig.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-white text-base tracking-tight leading-tight group-hover:text-teal-300 transition-colors">
                  {businessConfig.name}
                </h1>
                <span className="bg-teal-500/10 text-teal-400 border border-teal-500/20 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-teal-400" />
                  Google Review AI
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                {businessConfig.category} • Live Suite
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800 overflow-x-auto scrollbar-none">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.key;

              return (
                <button
                  key={item.key}
                  onClick={() => setActiveTab(item.key)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-teal-500 text-slate-950 shadow-md shadow-teal-500/20'
                      : item.highlight
                      ? 'bg-slate-800 text-teal-300 hover:bg-slate-700 hover:text-white border border-teal-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-1.5 py-0.2 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Settings Quick Action */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('settings')}
              className={`p-2.5 rounded-xl border transition-all ${
                activeTab === 'settings'
                  ? 'bg-teal-500/20 border-teal-500 text-teal-300'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
              title="Business Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Mobile Horizontal Navigation Bar */}
        <div className="lg:hidden flex items-center gap-1 py-2 overflow-x-auto scrollbar-none border-t border-slate-800/80">
          {navItems.map((item) => {
            const IconComp = item.icon;
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? 'bg-teal-500 text-slate-950 font-bold'
                    : 'bg-slate-900 text-slate-300 border border-slate-800'
                }`}
              >
                <IconComp className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};
