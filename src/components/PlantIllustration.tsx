import React from 'react';
import { PlantId } from '../types/solaterra';

interface Props {
  plantId: PlantId;
  className?: string;
}

export const PlantIllustration: React.FC<Props> = ({ plantId, className = 'w-16 h-16' }) => {
  switch (plantId) {
    case 'cabai':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <circle cx="40" cy="40" r="36" fill="#FDECEA" />
          <path d="M40 16C44 12 50 13 52 17" stroke="#24543A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M36 22C36 18 44 18 44 22L42 26H38L36 22Z" fill="#79A95B" />
          <path
            d="M38 25C30 28 28 45 36 58C40 64 46 66 49 63C52 60 48 52 46 43C44 34 45 27 38 25Z"
            fill="#D94B45"
          />
          <path d="M36 33C34 38 35 45 38 51" stroke="#F6A6A2" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'tomat':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <circle cx="40" cy="40" r="36" fill="#FDECEA" />
          <circle cx="40" cy="44" r="20" fill="#D94B45" />
          <path d="M33 34C30 37 29 42 30 46" stroke="#F6A6A2" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M40 24C36 20 30 22 29 26C34 26 37 27 40 28C43 27 46 26 51 26C50 22 44 20 40 24Z" fill="#24543A" />
          <path d="M40 24V17" stroke="#24543A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'terong':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <circle cx="40" cy="40" r="36" fill="#F3ECF6" />
          <path d="M42 15C44 19 43 22 40 24" stroke="#24543A" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M33 27C35 23 45 23 47 27C52 38 54 55 44 62C36 67 27 60 28 48C29 38 31 31 33 27Z"
            fill="#80518D"
          />
          <path d="M32 27C35 22 45 22 48 27L44 31L40 28L36 31L32 27Z" fill="#79A95B" />
          <path d="M35 37C34 43 34 49 37 54" stroke="#C5A3CE" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'kentang':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <circle cx="40" cy="40" r="36" fill="#FBF5E4" />
          <ellipse cx="42" cy="44" rx="21" ry="15" transform="rotate(-12 42 44)" fill="#E6C77A" />
          <ellipse cx="30" cy="52" rx="11" ry="8" transform="rotate(14 30 52)" fill="#D3AF58" />
          <circle cx="38" cy="39" r="1.8" fill="#8E7030" />
          <circle cx="50" cy="43" r="1.8" fill="#8E7030" />
          <circle cx="44" cy="50" r="1.5" fill="#8E7030" />
          <path d="M34 26C36 22 42 21 44 25" stroke="#79A95B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'paprika':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <circle cx="40" cy="40" r="36" fill="#EEF6EA" />
          <path d="M40 16C42 19 41 23 40 25" stroke="#24543A" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M25 35C25 27 32 25 40 27C48 25 55 27 55 35C56 46 53 60 46 61C43 61 42 59 40 59C38 59 37 61 34 61C27 60 24 46 25 35Z"
            fill="#79A95B"
          />
          <path d="M33 27C36 24 44 24 47 27" stroke="#24543A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M31 35C30 41 31 47 33 52" stroke="#C5E0B4" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
};
