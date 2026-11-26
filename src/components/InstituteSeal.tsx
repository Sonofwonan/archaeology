import React from 'react';

interface InstituteSealProps {
  className?: string;
}

export const InstituteSeal: React.FC<InstituteSealProps> = ({ className = 'w-11 h-11' }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="50" cy="50" r="41" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 2" />
      <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="1.2" />

      {/* Classical Athenian Owl Silhouette */}
      <path
        d="M50 28C43.5 28 38.5 32.5 38.5 38.5C38.5 41.2 39.6 43.7 41.4 45.4C38.6 49.3 37.5 55.2 39.2 61.5C40.7 67 44.5 70.8 49.8 72L52.5 75.5L55 72C59.8 70.6 62.6 66.2 62.8 60.4C63 54.4 61 48.8 58.3 45.2C60.2 43.4 61.5 41.1 61.5 38.5C61.5 32.5 56.5 28 50 28Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Owl Eyes */}
      <circle cx="45.2" cy="37.8" r="2.3" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="54.8" cy="37.8" r="2.3" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="45.2" cy="37.8" r="0.8" fill="currentColor" />
      <circle cx="54.8" cy="37.8" r="0.8" fill="currentColor" />
      {/* Beak & Wing Detail */}
      <path d="M48.5 40.5L50 43.2L51.5 40.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 50C47.5 52 52.5 52 56 50" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M45 56C48 58 52 58 55 56" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M46.5 62C48.8 63.4 51.2 63.4 53.5 62" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

      {/* Left & Right Olive Sprigs */}
      <path d="M27 62C24.5 53 25 43 30 35" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <ellipse cx="24" cy="52" rx="2.8" ry="1.4" transform="rotate(-35 24 52)" fill="currentColor" />
      <ellipse cx="25" cy="44" rx="2.8" ry="1.4" transform="rotate(-25 25 44)" fill="currentColor" />
      <ellipse cx="28" cy="37" rx="2.6" ry="1.3" transform="rotate(-15 28 37)" fill="currentColor" />

      <path d="M73 62C75.5 53 75 43 70 35" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <ellipse cx="76" cy="52" rx="2.8" ry="1.4" transform="rotate(35 76 52)" fill="currentColor" />
      <ellipse cx="75" cy="44" rx="2.8" ry="1.4" transform="rotate(25 75 44)" fill="currentColor" />
      <ellipse cx="72" cy="37" rx="2.6" ry="1.3" transform="rotate(15 72 37)" fill="currentColor" />

      {/* Founding Year Stamp */}
      <text
        x="50"
        y="90.5"
        textAnchor="middle"
        fontSize="7.2"
        fontWeight="600"
        letterSpacing="1.6"
        fill="currentColor"
        fontFamily="serif"
      >
        EST · 1884
      </text>
    </svg>
  );
};
