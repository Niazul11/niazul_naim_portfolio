import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

interface PortraitImageProps {
  variant?: 'editorial' | 'avatar';
  className?: string;
}

const PORTRAIT_PATH = '/assets/profile/portrait.jpg';

export function PortraitImage({
  variant = 'editorial',
  className = '',
}: PortraitImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-[var(--accent-subtle)] via-[var(--surface)] to-[var(--highlight-subtle)] text-center ${className}`}
      >
        <BrandLogo size={variant === 'avatar' ? 'xs' : 'md'} />
        {variant === 'editorial' && (
          <span className="px-2 text-[11px] font-medium text-[var(--text-secondary)]">
            {PROFILE.brandName}
          </span>
        )}
      </div>
    );
  }

  const framingClass =
    variant === 'avatar'
      ? 'object-cover object-[50%_15%] scale-[1.55]'
      : 'object-cover object-[center_18%]';

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[var(--surface)] ${className}`}>
      <img
        src={PORTRAIT_PATH}
        alt={`Portrait of ${PROFILE.fullName}`}
        loading="eager"
        fetchPriority={variant === 'editorial' ? 'high' : 'auto'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full ${framingClass}`}
      />
    </div>
  );
}
