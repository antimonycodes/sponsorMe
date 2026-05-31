import { cn } from '@/utils/cn';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const sizeStyles = {
  sm: 'h-9',
  md: 'h-11',
  lg: 'h-14',
};

function Logo({ className, size = 'md', showText = true }: LogoProps) {
  return (
    <a href="/" className={cn('flex items-center gap-3 select-none', className)}>
      <img
        src="/logo.png"
        alt="SponsorMe"
        className={cn('w-auto object-contain', sizeStyles[size])}
      />
      {showText && (
        <span className={cn(
          'font-extrabold text-text-primary tracking-tight',
          size === 'sm' && 'text-xl',
          size === 'md' && 'text-2xl',
          size === 'lg' && 'text-3xl',
        )}>
          Sponsor<span className="text-accent">Me</span>
        </span>
      )}
    </a>
  );
}

export { Logo };
