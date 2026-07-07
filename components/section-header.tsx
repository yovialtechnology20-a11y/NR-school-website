import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  className?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  title,
  subtitle,
  description,
  className,
  align = 'center',
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-12',
        align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl',
        className
      )}
    >
      {subtitle && (
        <div
          className={cn(
            'inline-flex items-center gap-2 mb-3',
            align === 'center' && 'justify-center'
          )}
        >
          <span className="h-px w-8 bg-gold" />
          <span className="text-gold text-sm font-semibold uppercase tracking-widest">
            {subtitle}
          </span>
          {align === 'center' && <span className="h-px w-8 bg-gold" />}
        </div>
      )}
      <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">{title}</h2>
      {description && (
        <p className="text-muted-foreground text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
