import React, { useState } from 'react';
import { NeubrutalistReviewGenerator } from './components/NeubrutalistReviewGenerator';
import { BusinessConfig } from './types';

const defaultMascotWelcomeUrl = new URL('../thumbnails/1.png', import.meta.url).href;
const defaultMascotPointingUrl = new URL('../thumbnails/5.png', import.meta.url).href;
const defaultMascotWavingUrl = new URL('../thumbnails/3.png', import.meta.url).href;

export default function App() {
  const [businessConfig, setBusinessConfig] = useState<BusinessConfig>({
    id: 'biz_101',
    name: 'Bella Vista Trattoria & Pizzeria',
    category: 'Italian Restaurant & Pizzeria',
    address: '142 Market Street, Downtown',
    googlePlaceId: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
    googlePlaceUrl: 'https://search.google.com/local/writereview?placeid=ChIJN1t_tDeuEmsRUsoyG83frY4',
    logoUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    targetKeywords: [
      'best Italian downtown',
      'authentic wood-fired pizza',
      'fresh homemade pasta',
      'cozy dinner spot',
      'friendly service',
    ],
    dinerPresetTags: [
      'Wood-fired Pizza',
      'Homemade Pasta',
      'Tiramisu',
      'Great Wine List',
      'Cozy Ambience',
      'Attentive Staff',
      'Quick Service',
      'Family Friendly',
    ],
    mascotConfig: {
      welcomeUrl: defaultMascotWelcomeUrl,
      pointingUrl: defaultMascotPointingUrl,
      wavingUrl: defaultMascotWavingUrl,
    },
    autoResponseRules: {
      enabled: true,
      autoApprove5Star: true,
      delayHours: 1,
      tonePreference: 'Friendly & Professional',
      requireApprovalForLowRating: true,
    },
  });

  const handleSaveBusinessConfig = async (updated: BusinessConfig) => {
    setBusinessConfig(updated);
  };

  return (
    <NeubrutalistReviewGenerator
      businessConfig={businessConfig}
      onUpdateConfig={handleSaveBusinessConfig}
    />
  );
}

