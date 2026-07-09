import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`bg-[#2B2B30] rounded-lg border border-[#343A46] p-6 ${className}`}
    >
      {children}
    </div>
  );
}
