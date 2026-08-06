import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MascotConfig } from '../types';

export type CharacterPose = 'welcome' | 'pointing' | 'waving';

interface CharacterAvatarProps {
  pose: CharacterPose;
  mascotConfig?: MascotConfig;
  className?: string;
  speechBubbleText?: string;
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  pose,
  mascotConfig,
  className = '',
  speechBubbleText,
}) => {
  const [imgError, setImgError] = useState<boolean>(false);

  // Determine image URL based on current pose
  const getPoseImageUrl = (): string | undefined => {
    if (!mascotConfig) return undefined;
    switch (pose) {
      case 'welcome':
        return mascotConfig.welcomeUrl;
      case 'pointing':
        return mascotConfig.pointingUrl;
      case 'waving':
        return mascotConfig.wavingUrl;
      default:
        return undefined;
    }
  };

  const currentImageUrl = getPoseImageUrl();
  const showCustomImage = currentImageUrl && !imgError;
  const isLargeMascot = currentImageUrl?.includes('/5.png');
  const containerSizeClass = isLargeMascot
    ? 'relative w-64 h-72 sm:w-72 sm:h-80 flex items-center justify-center shrink-0 select-none'
    : 'relative w-48 h-56 sm:w-56 sm:h-64 flex items-center justify-center shrink-0 select-none';

  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        {speechBubbleText && (
          <motion.div
            key={speechBubbleText}
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -8 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="relative mb-3 max-w-xs sm:max-w-sm bg-white text-black px-4 py-3 rounded-2xl border-3 border-black shadow-[4px_4px_0px_#000] z-20"
          >
            <div className="font-bold text-xs sm:text-sm leading-snug flex items-start gap-2">
              <span className="text-base shrink-0 select-none">💬</span>
              <span className="text-slate-900 font-bold">{speechBubbleText}</span>
            </div>
            {/* CSS Triangle Tail pointing down */}
            <div className="absolute -bottom-[12px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[12px] border-t-black" />
            <div className="absolute -bottom-[8px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-white" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mascot Character Container with Smooth Pose Transition */}
      <motion.div
        key={pose}
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -10 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className={containerSizeClass}
      >
        {showCustomImage ? (
          <img
            src={currentImageUrl}
            alt={`Mascot ${pose}`}
            onError={() => setImgError(true)}
            className={`max-w-full max-h-full object-contain filter drop-shadow-[4px_4px_0px_rgba(0,0,0,0.15)] ${isLargeMascot ? 'relative translate-y-2' : ''}`}
          />
        ) : (
          /* SVG Vector Mascot Fallback */
          <svg
            viewBox="0 0 300 360"
            className="w-full h-full drop-shadow-sm"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#322B30" />
                <stop offset="100%" stopColor="#1E191C" />
              </linearGradient>
              <linearGradient id="suitGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2A2A32" />
                <stop offset="100%" stopColor="#1A1A20" />
              </linearGradient>
              <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF4ED" />
                <stop offset="100%" stopColor="#FCE4D6" />
              </linearGradient>
              <radialGradient id="softAura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="150" cy="180" r="115" fill="url(#softAura)" />

            <g id="body">
              <path d="M125 185 L150 235 L175 185 L160 170 L140 170 Z" fill="#FFFFFF" stroke="#1A1A20" strokeWidth="2.5" />
              <path d="M132 175 L150 220 L168 175" fill="#FFFFFF" stroke="#1A1A20" strokeWidth="2" />
              <path
                d="M90 340 L100 200 L125 180 L150 240 L175 180 L200 200 L210 340 Z"
                fill="url(#suitGrad)"
                stroke="#1A1A20"
                strokeWidth="3"
              />
              <path d="M100 200 L135 235 L125 180 Z" fill="#222228" stroke="#1A1A20" strokeWidth="2" />
              <path d="M200 200 L165 235 L175 180 Z" fill="#222228" stroke="#1A1A20" strokeWidth="2" />
              <circle cx="150" cy="270" r="3.5" fill="#E2E8F0" />
              <circle cx="150" cy="300" r="3.5" fill="#E2E8F0" />
            </g>

            <g id="head">
              <path d="M135 155 L135 180 L165 180 L165 155 Z" fill="url(#skinGrad)" stroke="#1A1A20" strokeWidth="2" />
              <path
                d="M105 110 C105 60, 195 60, 195 110 C195 150, 165 170, 150 170 C135 170, 105 150, 105 110 Z"
                fill="url(#skinGrad)"
                stroke="#1A1A20"
                strokeWidth="3"
              />
              <ellipse cx="120" cy="128" rx="10" ry="5" fill="#FB7185" opacity="0.45" />
              <ellipse cx="180" cy="128" rx="10" ry="5" fill="#FB7185" opacity="0.45" />

              <g id="leftEye">
                <ellipse cx="128" cy="115" rx="11" ry="15" fill="#3B2219" stroke="#1A1A20" strokeWidth="2" />
                <ellipse cx="128" cy="117" rx="7" ry="10" fill="#6E3E2A" />
                <circle cx="125" cy="110" r="4" fill="#FFFFFF" />
                <circle cx="131" cy="121" r="2" fill="#FFFFFF" opacity="0.8" />
                <path d="M114 104 C120 98, 136 98, 141 104" stroke="#1A1A20" strokeWidth="3" strokeLinecap="round" fill="none" />
              </g>
              <g id="rightEye">
                <ellipse cx="172" cy="115" rx="11" ry="15" fill="#3B2219" stroke="#1A1A20" strokeWidth="2" />
                <ellipse cx="172" cy="117" rx="7" ry="10" fill="#6E3E2A" />
                <circle cx="169" cy="110" r="4" fill="#FFFFFF" />
                <circle cx="175" cy="121" r="2" fill="#FFFFFF" opacity="0.8" />
                <path d="M158 104 C164 98, 180 98, 185 104" stroke="#1A1A20" strokeWidth="3" strokeLinecap="round" fill="none" />
              </g>

              <path d="M117 93 Q127 88 137 93" stroke="#22181C" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M163 93 Q173 88 183 93" stroke="#22181C" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M150 125 L151 127" stroke="#1A1A20" strokeWidth="2.5" strokeLinecap="round" />

              <path
                d="M138 138 Q150 152 162 138 Z"
                fill="#E11D48"
                stroke="#1A1A20"
                strokeWidth="2.5"
              />
              <path d="M143 144 Q150 138 157 144 Q150 150 143 144 Z" fill="#FDA4AF" />

              <g id="hair">
                <path d="M95 110 C90 140, 85 160, 100 175 C105 160, 105 130, 105 110 Z" fill="url(#hairGrad)" stroke="#1A1A20" strokeWidth="2" />
                <path d="M205 110 C210 140, 215 160, 200 175 C195 160, 195 130, 195 110 Z" fill="url(#hairGrad)" stroke="#1A1A20" strokeWidth="2" />
                <path d="M100 110 C95 55, 205 55, 200 110 C205 80, 95 80, 100 110 Z" fill="url(#hairGrad)" stroke="#1A1A20" strokeWidth="3" />
                <path d="M102 100 Q120 120 135 105 Q145 125 155 105 Q170 120 198 100 Q180 75 102 100 Z" fill="url(#hairGrad)" stroke="#1A1A20" strokeWidth="2.5" />
                <path d="M115 75 Q150 65 185 75" stroke="#65555C" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
              </g>
            </g>

            {pose === 'welcome' && (
              <g id="poseWelcome">
                <path d="M95 200 L125 240 L145 230" stroke="#1A1A20" strokeWidth="16" strokeLinecap="round" />
                <path d="M95 200 L125 240 L145 230" stroke="#2A2A32" strokeWidth="11" strokeLinecap="round" />
                <path d="M205 200 L175 240 L155 230" stroke="#1A1A20" strokeWidth="16" strokeLinecap="round" />
                <path d="M205 200 L175 240 L155 230" stroke="#2A2A32" strokeWidth="11" strokeLinecap="round" />
                <g id="handsTogether">
                  <path
                    d="M142 215 C142 200, 150 195, 150 195 C150 195, 158 200, 158 215 L158 235 L142 235 Z"
                    fill="url(#skinGrad)"
                    stroke="#1A1A20"
                    strokeWidth="2.5"
                  />
                  <line x1="150" y1="200" x2="150" y2="232" stroke="#1A1A20" strokeWidth="2" />
                </g>
              </g>
            )}

            {pose === 'pointing' && (
              <g id="posePointing">
                <path d="M95 200 L80 260" stroke="#1A1A20" strokeWidth="16" strokeLinecap="round" />
                <path d="M95 200 L80 260" stroke="#2A2A32" strokeWidth="11" strokeLinecap="round" />
                <path d="M200 195 L245 185 L275 175" stroke="#1A1A20" strokeWidth="16" strokeLinecap="round" />
                <path d="M200 195 L245 185 L275 175" stroke="#2A2A32" strokeWidth="11" strokeLinecap="round" />
                <g id="pointingHand">
                  <circle cx="265" cy="178" r="11" fill="url(#skinGrad)" stroke="#1A1A20" strokeWidth="2.5" />
                  <path d="M265 172 L290 168 C294 167, 296 173, 292 176 L267 184 Z" fill="url(#skinGrad)" stroke="#1A1A20" strokeWidth="2" />
                </g>
              </g>
            )}

            {pose === 'waving' && (
              <g id="poseWaving">
                <path d="M95 200 L75 260" stroke="#1A1A20" strokeWidth="16" strokeLinecap="round" />
                <path d="M95 200 L75 260" stroke="#2A2A32" strokeWidth="11" strokeLinecap="round" />
                <path d="M200 195 L230 150 L245 110" stroke="#1A1A20" strokeWidth="16" strokeLinecap="round" />
                <path d="M200 195 L230 150 L245 110" stroke="#2A2A32" strokeWidth="11" strokeLinecap="round" />
                <g id="wavingHand">
                  <path
                    d="M235 115 Q245 85 255 105 Q262 90 268 110 Q272 100 274 118 C276 130, 250 140, 235 125 Z"
                    fill="url(#skinGrad)"
                    stroke="#1A1A20"
                    strokeWidth="2.5"
                  />
                </g>
              </g>
            )}
          </svg>
        )}
      </motion.div>
    </div>
  );
};

