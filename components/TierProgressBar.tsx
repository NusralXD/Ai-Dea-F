import React from 'react';
import { TIER_THRESHOLDS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface TierProgressBarProps {
  tier: number;
  xp: number;
}

export const TierProgressBar: React.FC<TierProgressBarProps> = ({ tier, xp }) => {
  const { t } = useLanguage();
  const maxTier = TIER_THRESHOLDS.length;

  const currentTierXP = TIER_THRESHOLDS[tier - 1] ?? 0;
  const nextTierXP = tier < maxTier ? TIER_THRESHOLDS[tier] : xp;
  
  const xpInTier = xp - currentTierXP;
  const xpForNextTier = nextTierXP - currentTierXP;
  
  const progressPercentage = (tier >= maxTier && xp >= nextTierXP) ? 100 : Math.min((xpInTier / xpForNextTier) * 100, 100);

  return (
    <div className="my-2">
      <div className="flex justify-between items-baseline mb-1">
        <h3 className="text-xs font-bold uppercase tracking-wider text-brand-primary-600 dark:text-brand-primary-400">
          {t('tier')} {tier}
        </h3>
        {tier < maxTier && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {xpInTier} / {xpForNextTier} {t('xp')}
          </span>
        )}
      </div>
      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-brand-primary-400 to-brand-primary-600 h-2 rounded-full transition-all duration-500 ease-out" 
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};
