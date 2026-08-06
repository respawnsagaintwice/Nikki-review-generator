import React, { useState } from 'react';
import { Save, Sparkles, Building2, Sliders, CheckCircle2, Tag } from 'lucide-react';
import { BusinessConfig } from '../types';

interface SettingsViewProps {
  businessConfig: BusinessConfig;
  onSaveConfig: (updated: BusinessConfig) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ businessConfig, onSaveConfig }) => {
  const [form, setForm] = useState<BusinessConfig>(businessConfig);
  const [newKeyword, setNewKeyword] = useState<string>('');
  const [newPresetTag, setNewPresetTag] = useState<string>('');
  const [savedMessage, setSavedMessage] = useState<boolean>(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(form);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  const addKeyword = () => {
    if (newKeyword.trim() && !form.targetKeywords.includes(newKeyword.trim())) {
      setForm({ ...form, targetKeywords: [...form.targetKeywords, newKeyword.trim()] });
      setNewKeyword('');
    }
  };

  const removeKeyword = (kw: string) => {
    setForm({ ...form, targetKeywords: form.targetKeywords.filter((k) => k !== kw) });
  };

  const addPresetTag = () => {
    if (newPresetTag.trim() && !form.dinerPresetTags.includes(newPresetTag.trim())) {
      setForm({ ...form, dinerPresetTags: [...form.dinerPresetTags, newPresetTag.trim()] });
      setNewPresetTag('');
    }
  };

  const removePresetTag = (tag: string) => {
    setForm({ ...form, dinerPresetTags: form.dinerPresetTags.filter((t) => t !== tag) });
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Business Profile & Automation Rules
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Configure Google Review links, automated response parameters, and diner QR preset tags.
          </p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          Save Business Settings
        </button>
      </div>

      {savedMessage && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 p-4 rounded-xl text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          Settings successfully saved and synced across AI review engine!
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Section 1: Business Profile */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Building2 className="w-4 h-4 text-amber-400" />
            Google Business Profile Details
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Business Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Category / Specialty</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Address / Location</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Direct Google Maps Review URL</label>
              <input
                type="text"
                value={form.googlePlaceUrl}
                onChange={(e) => setForm({ ...form, googlePlaceUrl: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Logo URL</label>
              <input
                type="text"
                value={form.logoUrl}
                onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Automated Scheduling Rules */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sliders className="w-4 h-4 text-blue-400" />
            Automated Response & Scheduling Rules
          </h3>

          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between bg-slate-800/80 p-3 rounded-xl border border-slate-700/60">
              <div>
                <div className="font-semibold text-white">Enable Automated Responses</div>
                <div className="text-slate-400 text-[11px]">AI drafts and schedules responses automatically</div>
              </div>
              <input
                type="checkbox"
                checked={form.autoResponseRules.enabled}
                onChange={(e) =>
                  setForm({
                    ...form,
                    autoResponseRules: { ...form.autoResponseRules, enabled: e.target.checked },
                  })
                }
                className="w-5 h-5 accent-blue-600 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between bg-slate-800/80 p-3 rounded-xl border border-slate-700/60">
              <div>
                <div className="font-semibold text-white">Auto-Approve 5-Star Reviews</div>
                <div className="text-slate-400 text-[11px]">Automatically post AI response after scheduled delay</div>
              </div>
              <input
                type="checkbox"
                checked={form.autoResponseRules.autoApprove5Star}
                onChange={(e) =>
                  setForm({
                    ...form,
                    autoResponseRules: { ...form.autoResponseRules, autoApprove5Star: e.target.checked },
                  })
                }
                className="w-5 h-5 accent-blue-600 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between bg-slate-800/80 p-3 rounded-xl border border-slate-700/60">
              <div>
                <div className="font-semibold text-white">Require Manual Approval for Low Ratings (1-3 Stars)</div>
                <div className="text-slate-400 text-[11px]">Prevent auto-posting on sensitive reviews</div>
              </div>
              <input
                type="checkbox"
                checked={form.autoResponseRules.requireApprovalForLowRating}
                onChange={(e) =>
                  setForm({
                    ...form,
                    autoResponseRules: {
                      ...form.autoResponseRules,
                      requireApprovalForLowRating: e.target.checked,
                    },
                  })
                }
                className="w-5 h-5 accent-blue-600 rounded cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Scheduled Response Delay (Hours)</label>
              <input
                type="number"
                min={0}
                max={24}
                value={form.autoResponseRules.delayHours}
                onChange={(e) =>
                  setForm({
                    ...form,
                    autoResponseRules: {
                      ...form.autoResponseRules,
                      delayHours: parseInt(e.target.value) || 1,
                    },
                  })
                }
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

      </div>

      {/* Section 3: Target SEO Keywords & Diner Preset Tags */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Local SEO Keywords */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Target Local SEO Keywords (Google Maps Search Boost)
          </h3>
          <p className="text-xs text-slate-400">
            These keywords are subtly woven into AI review drafts to boost your Google Maps search ranking.
          </p>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="text"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              placeholder="e.g. best wood-fired pizza downtown"
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
            />
            <button
              type="button"
              onClick={addKeyword}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl"
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {form.targetKeywords.map((kw, i) => (
              <span
                key={i}
                className="bg-slate-800 border border-slate-700 text-amber-300 text-xs px-2.5 py-1 rounded-xl flex items-center gap-1.5"
              >
                #{kw}
                <button
                  type="button"
                  onClick={() => removeKeyword(kw)}
                  className="text-slate-400 hover:text-red-400 font-bold ml-1"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Diner Preset Highlight Chips */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Tag className="w-4 h-4 text-emerald-400" />
            Diner Preset Highlight Chips
          </h3>
          <p className="text-xs text-slate-400">
            Quick tap options presented to diners on their phones when scanning your table QR code.
          </p>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="text"
              value={newPresetTag}
              onChange={(e) => setNewPresetTag(e.target.value)}
              placeholder="e.g. Cocktails, Tiramisu, Great Vibe"
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
            />
            <button
              type="button"
              onClick={addPresetTag}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl"
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {form.dinerPresetTags.map((tag, i) => (
              <span
                key={i}
                className="bg-slate-800 border border-slate-700 text-emerald-300 text-xs px-2.5 py-1 rounded-xl flex items-center gap-1.5"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removePresetTag(tag)}
                  className="text-slate-400 hover:text-red-400 font-bold ml-1"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

      </div>

    </form>
  );
};
