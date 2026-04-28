import { cn } from '../../utils/cn';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  className?: string;
  titleClassName?: string;
}

export default function SectionHeader({ title, subtitle, align = 'center', className, titleClassName }: SectionHeaderProps) {
  return (
    <div className={cn(align === 'center' ? 'text-center' : 'text-left', className)}>
      <h2 className={cn('font-display text-3xl md:text-4xl font-bold text-gray-900 leading-tight', titleClassName)}>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
