interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md';
}

export function BrandLogo({ size = 'sm' }: BrandLogoProps) {
  const dimensions =
    size === 'xs'
      ? 'h-5 w-5 rounded-[5px]'
      : size === 'md'
        ? 'h-9 w-9 rounded-lg'
        : 'h-7 w-7 rounded-md';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center bg-[#007D82] text-white ring-1 ring-inset ring-[#3DF2EA]/40 shadow-xs ${dimensions}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-[68%] w-[68%]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5.5 18.5V5.5L13.5 18.5V5.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 5.5V18.5"
          stroke="#3DF2EA"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function GitHubMark({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedInMark({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function IssuerMark({ issuer }: { issuer: string }) {
  const lower = issuer.toLowerCase();

  const renderGlyph = () => {
    if (lower.includes('microsoft')) {
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5 text-[var(--accent)]">
          <rect x="3" y="3" width="6" height="6" rx="1" />
          <rect x="11" y="3" width="6" height="6" rx="1" opacity="0.72" />
          <rect x="3" y="11" width="6" height="6" rx="1" opacity="0.72" />
          <rect x="11" y="11" width="6" height="6" rx="1" opacity="0.45" />
        </svg>
      );
    }
    if (lower.includes('amazon') || lower.includes('aws')) {
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-[var(--highlight)]">
          <path
            d="M4 12.5C6.8 14.8 12.6 15.1 16 12.6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M14.2 11.4L16.3 12.5L15.4 14.7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 9.5L8.3 5.5L10.1 9.5M7 8.4H9.6M11.6 5.5L12.6 9.5L13.8 6.5L15 9.5L16 5.5"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }
    if (lower.includes('hugging')) {
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-[var(--highlight)]">
          <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="7.7" cy="8.7" r="1" fill="currentColor" />
          <circle cx="12.3" cy="8.7" r="1" fill="currentColor" />
          <path
            d="M7.3 11.8C8.1 12.9 9 13.4 10 13.4C11 13.4 11.9 12.9 12.7 11.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5 text-[var(--accent)]">
        <path
          d="M10 3L12.1 7.9L17 10L12.1 12.1L10 17L7.9 12.1L3 10L7.9 7.9L10 3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  };

  return (
    <span
      aria-hidden="true"
      className="glass-chip inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
    >
      {renderGlyph()}
    </span>
  );
}
