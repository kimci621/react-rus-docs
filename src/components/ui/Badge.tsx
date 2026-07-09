import { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'success' | 'error' | 'warning' | 'info';
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = 'info', children, className = '' }: BadgeProps) {
  const variants: Record<string, string> = {
    success: 'bg-[#4CAF50]/20 text-[#4CAF50] border-[#4CAF50]/30',
    error: 'bg-[#EF5350]/20 text-[#EF5350] border-[#EF5350]/30',
    warning: 'bg-[#FFA726]/20 text-[#FFA726] border-[#FFA726]/30',
    info: 'bg-[#58C4DC]/20 text-[#58C4DC] border-[#58C4DC]/30',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
