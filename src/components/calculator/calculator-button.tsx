"use client";

import { cn } from '@/lib/utils';

interface CalculatorButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'muted' | 'gradient';
  className?: string;
}

export function CalculatorButton({
  label,
  onClick,
  variant = 'secondary',
  className,
}: CalculatorButtonProps) {
  const baseClasses =
    'h-14 sm:h-16 text-xl sm:text-2xl font-semibold rounded-lg transition-transform duration-100 ease-in-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background';

  const variantClasses = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    muted: 'bg-muted text-muted-foreground hover:bg-muted/80',
    gradient: 'bg-main-gradient text-primary-foreground hover:opacity-90',
  };

  return (
    <button
      onClick={onClick}
      className={cn(baseClasses, variantClasses[variant], className)}
    >
      {label}
    </button>
  );
}
