import React from 'react';

interface IllustrationProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

export function FloatingPetal({ className, ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 60 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M30 5C45 25 58 45 48 65C38 80 22 80 12 65C2 45 15 25 30 5Z"
        fill="currentColor"
        style={{ transformOrigin: 'center' }}
      />
    </svg>
  );
}

export function CurvedLeafBranch({ className, ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Stem */}
      <path
        d="M20 180C40 140 60 90 55 20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Leaf 1 (Left) */}
      <path
        d="M48 115C30 115 15 105 20 95C25 85 40 100 48 110Z"
        fill="currentColor"
        opacity="0.85"
      />
      {/* Leaf 2 (Right) */}
      <path
        d="M52 135C70 135 85 125 80 115C75 105 60 120 52 130Z"
        fill="currentColor"
        opacity="0.85"
      />
      {/* Leaf 3 (Left higher) */}
      <path
        d="M53 75C38 70 28 55 35 48C42 41 48 60 53 70Z"
        fill="currentColor"
        opacity="0.85"
      />
      {/* Leaf 4 (Right higher) */}
      <path
        d="M55 95C72 90 80 75 75 68C70 61 60 80 55 90Z"
        fill="currentColor"
        opacity="0.85"
      />
      {/* Top Leaf */}
      <path
        d="M55 20C55 10 50 2 45 5C40 8 48 15 55 20Z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}

export function EditorialBloomOutline({ className, ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Center core */}
      <circle cx="100" cy="100" r="10" stroke="currentColor" strokeWidth="1" />
      {/* Petals */}
      <path
        d="M100 90C100 70 120 50 110 50C100 50 100 70 100 90Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M100 110C100 130 80 150 90 150C100 150 100 130 100 110Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M90 100C70 100 50 80 50 90C50 100 70 100 90 100Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M110 100C130 100 150 120 150 110C150 100 130 100 110 100Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      {/* Diagonals */}
      <path
        d="M93 93C80 80 60 70 70 60C80 50 90 80 93 93Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M107 107C120 120 140 130 130 140C120 150 110 120 107 107Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M107 93C120 80 140 70 130 60C120 50 110 80 107 93Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M93 107C80 120 60 130 70 140C80 150 90 120 93 107Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      {/* Outer abstract ring */}
      <circle
        cx="100"
        cy="100"
        r="75"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeDasharray="4 6"
        opacity="0.5"
      />
    </svg>
  );
}
