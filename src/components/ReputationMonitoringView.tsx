import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bell, Globe, Check, AlertTriangle, ShieldCheck, Mail, Smartphone, RefreshCw, Radio, ExternalLink } from 'lucide-react';

export const ReputationMonitoringView: React.FC = () => {
  const [emailAlerts, setEmailAlerts] = useState<boolean>(true);
  const [smsAlerts, setSmsAlerts] = useState<boolean>(true);
  const [negativeAlertOnly, setNegativeAlertOnly] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const mockFeed = [
    {
      id: 'm1',
      source: 'Google Maps',
      type: 'New 5-Star Review',
      author: 'Marcus Vance',
      time: '12 mins ago',
      content: 'Hands down the best wood-fired pizza in downtown!',
      sentiment: 'Positive',
      status: 'Alert Sent (SMS)',
    },
    {
      id: 'm2',
      source: 'Yelp',
      type: 'Mention Detected',
      author: 'Local Foodie Blog',
      time: '1 hour ago',
      content: 'Featured Bella Vista in Top 5 Italian Spots Downtown!',
      sentiment: 'Positive',
      status: 'Logged',
    },
    {
      id: 'm3',
      source: 'TripAdvisor',
      type: 'New 2-Star Review',
      author: 'David K.',
      time: '3 hours ago',
      content: 'Waited almost 40 minutes for our table even with reservation.',
      sentiment: 'Negative',
      status: 'Immediate Priority Alert',
    },
    {
      id: 'm4',
      source: 'Google Maps',
      type: 'New 5-Star Review',
      author: 'Elena Rostova',
      time: '5 hours ago',
      content: 'Celebrated our anniversary here last night. Cozy ambience!',
      sentiment: 'Positive',
      status: 'Alert Sent (Email)',
    },
  ];

  const handleSavePreferences = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 text-teal-400 border border-teal-500/20 text-xs rounded-full font-semibold mb-2">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            24/7 Web Crawler & Google Sync
          </div>
          <h2 className="text-xl font-bold text-white">Reputation Monitoring & Alerts</h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Get instant alerts when customers post new Google reviews or mention your business across Yelp, TripAdvisor, and social platforms.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3.5 py-2 rounded-xl text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          Monitoring Active Across 4 Channels
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Live Alerts Stream */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-teal-400" />
              Live Activity & Mention Stream
            </h3>
            <span className="text-xs text-slate-400 font-mono">Updated 1 min ago</span>
          </div>

          <div className="space-y-3">
            {mockFeed.map((item) => (
              <div
                key={item.id}
                className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-700 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-slate-800 text-teal-300 font-semibold px-2 py-0.5 rounded">
                      {item.source}
                    </span>
                    <span className="text-xs font-bold text-white">{item.type}</span>
                    <span className="text-[10px] text-slate-500">• {item.time}</span>
                  </div>
                  <p className="text-xs text-slate-300 italic">"{item.content}"</p>
                  <span className="text-[10px] text-slate-400 block font-medium">By {item.author}</span>
                </div>

                <div className="text-right shrink-0">
                  <span
                    className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
                      item.sentiment === 'Positive'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alert Notifications Configuration */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
              <Bell className="w-4 h-4 text-teal-400" />
              Notification Settings
            </h3>

            <div className="space-y-4 text-xs">
              
              {/* Email Switch */}
              <div className="flex items-center justify-between p-3.5 bg-slate-950 border border-slate-800 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-teal-500/10 text-teal-400 rounded-lg">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Instant Email Alerts</div>
                    <div className="text-[10px] text-slate-400">Send summary to owner@bellavista.com</div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="w-4 h-4 accent-teal-400 rounded cursor-pointer"
                />
              </div>

              {/* SMS Switch */}
              <div className="flex items-center justify-between p-3.5 bg-slate-950 border border-slate-800 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">SMS Priority Notification</div>
                    <div className="text-[10px] text-slate-400">Text message for urgent ratings</div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={smsAlerts}
                  onChange={(e) => setSmsAlerts(e.target.checked)}
                  className="w-4 h-4 accent-teal-400 rounded cursor-pointer"
                />
              </div>

              {/* Negative Rating Filter */}
              <div className="flex items-center justify-between p-3.5 bg-slate-950 border border-slate-800 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Urgent Negative Alerts Only</div>
                    <div className="text-[10px] text-slate-400">Alert only if review is ≤ 3 stars</div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={negativeAlertOnly}
                  onChange={(e) => setNegativeAlertOnly(e.target.checked)}
                  className="w-4 h-4 accent-teal-400 rounded cursor-pointer"
                />
              </div>

            </div>
          </div>

          <button
            type="button"
            onClick={handleSavePreferences}
            className="w-full py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-teal-500/20 cursor-pointer"
          >
            {savedSuccess ? (
              <>
                <Check className="w-4 h-4" />
                Alert Preferences Saved!
              </>
            ) : (
              <>
                <Bell className="w-4 h-4" />
                Save Monitoring Rules
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
