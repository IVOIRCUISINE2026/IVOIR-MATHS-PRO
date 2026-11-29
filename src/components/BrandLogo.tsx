import React from 'react';
import {
  BarChart3,
  Box,
  Compass,
  Dice5,
  Equal,
  Grid3X3,
  Layers,
  Sigma,
  Superscript,
  TrendingUp,
  Triangle,
} from 'lucide-react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Logo original IVOIR'MATHS PRO : associe le symbole mathématique Sigma,
 * des chiffres / π et une feuille verte d'identité ivoirienne.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 36, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#138A45" />
      <rect x="4" y="4" width="56" height="56" rx="13" fill="#087A3A" fillOpacity="0.35" />
      {/* Feuille verte */}
      <path
        d="M40 12C46.5 11.5 52.5 15.2 53.8 21.5C47.8 23.8 41.2 21.2 39.4 15.4C39 14.1 39.3 12.9 40 12Z"
        fill="#A5D6A7"
      />
      <path
        d="M40 21C43.2 18.2 47.2 16.6 51.5 16.2"
        stroke="#087A3A"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Symbole Sigma */}
      <path
        d="M42 20H21L33 32L21 44H42.5"
        stroke="#FFFFFF"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M42 20V23.5M42.5 44V40.5" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
      {/* Chiffres & symbole mathématique */}
      <text
        x="12"
        y="19"
        fill="#A5D6A7"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fontSize="8.5"
      >
        1
      </text>
      <text
        x="47"
        y="49"
        fill="#A5D6A7"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fontSize="9"
      >
        π
      </text>
      <text
        x="11"
        y="50"
        fill="#FFFFFF"
        fillOpacity="0.8"
        fontFamily="monospace"
        fontWeight="700"
        fontSize="7"
      >
        2²
      </text>
    </svg>
  );
};

export const CategoryIcon: React.FC<{ iconKey: string; className?: string }> = ({
  iconKey,
  className = 'w-5 h-5',
}) => {
  switch (iconKey) {
    case 'sigma':
      return <Sigma className={className} />;
    case 'superscript':
      return <Superscript className={className} />;
    case 'equal':
      return <Equal className={className} />;
    case 'curve':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <path d="M4 18C6 11 10 6 20 5" strokeLinecap="round" />
          <path d="M4 20V4M4 16H20" strokeOpacity="0.35" strokeLinecap="round" />
        </svg>
      );
    case 'trending':
      return <TrendingUp className={className} />;
    case 'triangle':
      return <Triangle className={className} />;
    case 'dice':
      return <Dice5 className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'tangent':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <path d="M4 19C8 19 10 6 20 6" strokeLinecap="round" />
          <path d="M6 16L17 5" strokeDasharray="2 2" strokeLinecap="round" />
        </svg>
      );
    case 'compass':
      return <Compass className={className} />;
    case 'box':
      return <Box className={className} />;
    case 'chart':
      return <BarChart3 className={className} />;
    case 'grid':
      return <Grid3X3 className={className} />;
    default:
      return <Sigma className={className} />;
  }
};
