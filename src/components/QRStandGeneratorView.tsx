import React, { useState } from 'react';
import { QRCodeSVG } from './QRCodeSVG';
import { BusinessConfig } from '../types';
import { Printer, Sparkles, QrCode, Download, Eye, Palette } from 'lucide-react';

interface QRStandGeneratorViewProps {
  businessConfig: BusinessConfig;
}

export const QRStandGeneratorView: React.FC<QRStandGeneratorViewProps> = ({ businessConfig }) => {
  const [promoTitle, setPromoTitle] = useState<string>('Loved Your Meal Today?');
  const [promoSubtitle, setPromoSubtitle] = useState<string>(
    'Scan the QR code to leave us a quick 5-star Google Review!'
  );
  const [incentiveText, setIncentiveText] = useState<string>('🎁 Show your review to staff for a free dessert on your next visit!');
  const [standTheme, setStandTheme] = useState<'slate' | 'emerald' | 'amber' | 'navy'>('slate');

  const themeColors = {
    slate: { bg: 'bg-slate-900', border: 'border-slate-800', accent: 'text-amber-400', qrBg: '#0F172A', qrFg: '#F8FAFC' },
    emerald: { bg: 'bg-emerald-950', border: 'border-emerald-800', accent: 'text-emerald-400', qrBg: '#022C22', qrFg: '#ECFDF5' },
    amber: { bg: 'bg-amber-950', border: 'border-amber-800', accent: 'text-amber-400', qrBg: '#451A03', qrFg: '#FEF3C7' },
    navy: { bg: 'bg-slate-950', border: 'border-blue-900', accent: 'text-blue-400', qrBg: '#030712', qrFg: '#EFF6FF' },
  }[standTheme];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Table Stand & QR Sticker Builder
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-2.5 py-0.5 rounded-full font-medium">
              Print Ready
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Print acrylic table tents or stickers. When diners scan this QR code, they get automated 1-tap AI review options!
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all self-start sm:self-auto"
        >
          <Printer className="w-4 h-4" />
          Print Table Stand / Save PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Customization Controls */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Palette className="w-4 h-4 text-amber-400" />
            Customize Table Stand Design
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Theme Color</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { key: 'slate', name: 'Dark Slate' },
                  { key: 'emerald', name: 'Emerald' },
                  { key: 'amber', name: 'Warm Amber' },
                  { key: 'navy', name: 'Royal Navy' },
                ].map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setStandTheme(t.key as any)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-medium border text-center transition-all ${
                      standTheme === t.key
                        ? 'bg-blue-600 text-white border-blue-400 shadow-sm'
                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Headline Text</label>
              <input
                type="text"
                value={promoTitle}
                onChange={(e) => setPromoTitle(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Subheadline Instruction</label>
              <textarea
                rows={2}
                value={promoSubtitle}
                onChange={(e) => setPromoSubtitle(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Customer Offer / Reward (Optional)</label>
              <input
                type="text"
                value={incentiveText}
                onChange={(e) => setIncentiveText(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60 text-xs text-slate-300 flex items-start gap-2.5 mt-4">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Tip for Business Owners:</strong> Placing these QR stands on dining tables or near checkout increases review generation by an average of <strong>3.5x</strong>!
            </span>
          </div>
        </div>

        {/* Right Column: Live Printable Stand Preview */}
        <div className="lg:col-span-7 flex justify-center">
          
          {/* Printable Container */}
          <div className="print-container w-full max-w-sm">
            
            {/* Table Stand Frame */}
            <div
              className={`rounded-[28px] border-4 p-6 text-center text-white shadow-2xl space-y-5 transition-all ${themeColors.bg} ${themeColors.border}`}
            >
              {/* Header Logo & Name */}
              <div className="space-y-2">
                <div className="w-16 h-16 rounded-2xl border-2 border-amber-400 overflow-hidden mx-auto shadow-md bg-slate-800">
                  <img src={businessConfig.logoUrl} alt={businessConfig.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-extrabold tracking-tight text-white">{businessConfig.name}</h3>
                <p className="text-xs text-slate-300 font-medium uppercase tracking-widest">{businessConfig.category}</p>
              </div>

              {/* Title Callout */}
              <div className="bg-slate-800/80 border border-slate-700/60 p-3 rounded-2xl">
                <h4 className="text-base font-bold text-amber-400">{promoTitle}</h4>
                <p className="text-xs text-slate-200 mt-1 leading-snug">{promoSubtitle}</p>
              </div>

              {/* Central QR Code Display */}
              <div className="py-2 flex flex-col items-center justify-center">
                <QRCodeSVG
                  value={`${window.location.origin}/review`}
                  size={190}
                  bgColor={themeColors.qrBg}
                  fgColor={themeColors.qrFg}
                  logoUrl={businessConfig.logoUrl}
                />
                <div className="mt-2 text-[11px] font-semibold text-slate-300 flex items-center gap-1">
                  <QrCode className="w-3.5 h-3.5 text-amber-400" />
                  Scan with Camera App
                </div>
              </div>

              {/* Incentive Offer Box */}
              {incentiveText && (
                <div className="bg-amber-500/10 border border-amber-500/30 p-2.5 rounded-xl text-xs text-amber-300 font-medium">
                  {incentiveText}
                </div>
              )}

              {/* Footer */}
              <div className="text-[10px] text-slate-400 border-t border-slate-800 pt-3">
                Google Reviews Powered by LocalPulse AI • {businessConfig.address}
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
