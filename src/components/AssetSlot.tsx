import { useState } from 'react';
import {
  BACKGROUNDS,
  CHARACTER_POSES,
  type BackgroundId,
  type CharacterPose,
} from '../config/levels';

interface CampusBackdropProps {
  sceneMode?: 'title' | 'stage';
  background?: BackgroundId;
}

export function CampusBackdrop({
  sceneMode = 'stage',
  background = 'campus',
}: CampusBackdropProps) {
  const [failedBg, setFailedBg] = useState<string | null>(null);
  const src = BACKGROUNDS[background];
  const imgFailed = failedBg === src;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-500 ${
        background === 'studio' ? 'bg-[#EEF2F7]' : 'bg-[#E2F3F0]'
      }`}
      aria-hidden="true"
    >
      {!imgFailed && (
        <img
          key={src}
          src={src}
          alt=""
          onError={() => setFailedBg(src)}
          className={`h-full w-full object-cover object-center transition-transform duration-700 ${
            sceneMode === 'stage' ? 'scale-[1.03]' : 'scale-100'
          }`}
        />
      )}

      {/* Animated warm sunlight rays drifting gently across scene */}
      <div className="absolute -top-24 left-1/4 h-[140%] w-48 bg-gradient-to-b from-[#FFFFFF]/40 via-[#CCFBF1]/16 to-transparent blur-xl animate-jobly-sun" />
      <div
        className="absolute -top-20 right-1/3 h-[130%] w-32 bg-gradient-to-b from-[#FFFFFF]/30 via-[#EDE9FE]/14 to-transparent blur-lg animate-jobly-sun"
        style={{ animationDelay: '-3.5s' }}
      />

      {/* Atmospheric horizon gradient & grounded floor depth */}
      <div
        className={
          sceneMode === 'title'
            ? 'absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/24 via-transparent to-[#0F172A]/22'
            : background === 'spotlight'
              ? 'absolute inset-0 bg-gradient-to-b from-[#0F172A]/18 via-transparent to-[#0F172A]/30'
              : background === 'studio'
                ? 'absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/32 via-[#F8FAFC]/18 to-[#0F172A]/16'
                : 'absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/42 via-[#F8FAFC]/28 to-[#0F172A]/26'
        }
      />

      {/* Soft edge vignette to frame the game viewport */}
      <div className="absolute inset-0 shadow-[inset_0_0_90px_rgba(15,23,42,0.12)]" />
    </div>
  );
}

interface CharacterStageActorProps {
  pose: CharacterPose;
  className?: string;
  size?: 'hero' | 'stage' | 'victory';
  floating?: boolean;
  speech?: string;
  speechTone?: 'default' | 'teal' | 'warn' | 'purple';
  speechLabel?: string;
}

const SIZE_CLASSES: Record<
  NonNullable<CharacterStageActorProps['size']>,
  string
> = {
  hero: 'h-[300px] sm:h-[380px] lg:h-[460px]',
  stage: 'h-[210px] sm:h-[260px] lg:h-[350px]',
  victory: 'h-[195px] sm:h-[235px]',
};

const SPEECH_LABEL_TONE = {
  default: 'text-[#0F766E]',
  teal: 'text-[#0F766E]',
  warn: 'text-[#C2410C]',
  purple: 'text-[#6D28D9]',
};

export function CharacterSlot({
  pose,
  className = '',
  size = 'stage',
  floating = false,
  speech,
  speechTone = 'default',
  speechLabel,
}: CharacterStageActorProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const asset = CHARACTER_POSES[pose];

  return (
    <div
      className={`relative flex flex-col items-center justify-end ${className}`}
      data-pose={pose}
    >
      {/* Visual-novel comic speech bubble floating cleanly above the character */}
      {speech && (
        <div
          key={speech}
          className={`relative z-20 mb-2 w-full max-w-[300px] rounded-[18px] bg-white px-4 py-3 text-left game-speech-bubble animate-jobly-pop ${
            speechTone === 'warn'
              ? 'border-[#C2410C] bg-[#FFF7ED]'
              : speechTone === 'purple'
                ? 'border-[#6D28D9] bg-[#F5F3FF]'
                : speechTone === 'teal'
                  ? 'border-[#0F766E] bg-[#F0FDFA]'
                  : 'border-[#0F172A] bg-white'
          }`}
        >
          {speechLabel && (
            <div
              className={`mb-0.5 text-[11px] font-extrabold uppercase tracking-wider ${SPEECH_LABEL_TONE[speechTone]}`}
            >
              {speechLabel}
            </div>
          )}
          <p className="text-sm font-extrabold leading-snug text-[#0F172A] sm:text-[15px]">
            {speech}
          </p>
          {/* Bubble tail pointing down at the student character */}
          <span
            className={`absolute -bottom-[11px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-r-[2.5px] border-b-[2.5px] ${
              speechTone === 'warn'
                ? 'border-[#C2410C] bg-[#FFF7ED]'
                : speechTone === 'purple'
                  ? 'border-[#6D28D9] bg-[#F5F3FF]'
                  : speechTone === 'teal'
                    ? 'border-[#0F766E] bg-[#F0FDFA]'
                    : 'border-[#0F172A] bg-white'
            }`}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Character standing directly in the campus scene — NO card box cage! */}
      <div className="relative flex items-end justify-center pt-1">
        {/* Crisp radial contrast spotlight halo so navy hoodie pops on any backdrop */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-6 top-2 -z-0 mx-auto h-[84%] w-[92%] rounded-full bg-radial from-[#FFFFFF]/88 via-[#CCFBF1]/42 to-transparent blur-md"
          aria-hidden="true"
        />

        {/* Grounded contact shadow ellipse right under her sneakers */}
        <div
          className="pointer-events-none absolute bottom-1 h-4 w-36 rounded-full bg-[#0F172A]/25 blur-[5px] sm:w-44"
          aria-hidden="true"
        />

        {!imgFailed ? (
          <img
            key={pose}
            src={asset.src}
            alt={asset.alt}
            onError={() => setImgFailed(true)}
            draggable={false}
            className={`relative z-10 w-auto max-w-full select-none object-contain object-bottom drop-shadow-[0_12px_18px_rgba(15,23,42,0.22)] animate-jobly-pop ${SIZE_CLASSES[size]} ${
              floating ? 'animate-jobly-float' : ''
            }`}
          />
        ) : (
          <div
            className={`relative z-10 flex w-40 items-center justify-center rounded-[14px] border-2 border-dashed border-[#0F172A] bg-white/90 text-sm font-bold text-[#0F172A] ${SIZE_CLASSES[size]}`}
          >
            {asset.label}
          </div>
        )}
      </div>
    </div>
  );
}
