import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[hsl(225,12%,17%)] text-[hsl(225,10%,60%)] border border-[hsl(225,10%,18%)]',
        success: 'bg-[hsl(160,84%,39%)]/15 text-[hsl(160,84%,45%)] border border-[hsl(160,84%,39%)]/20',
        warning: 'bg-[hsl(38,92%,50%)]/15 text-[hsl(38,92%,55%)] border border-[hsl(38,92%,50%)]/20',
        error: 'bg-[hsl(0,84%,60%)]/15 text-[hsl(0,84%,65%)] border border-[hsl(0,84%,60%)]/20',
        info: 'bg-[hsl(210,100%,60%)]/15 text-[hsl(210,100%,65%)] border border-[hsl(210,100%,60%)]/20',
        brand: 'bg-[hsl(250,87%,63%)]/15 text-[hsl(250,87%,70%)] border border-[hsl(250,87%,63%)]/20',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

export function Badge({ className, variant, dot, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot && (
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            variant === 'success' && 'bg-[hsl(160,84%,45%)]',
            variant === 'warning' && 'bg-[hsl(38,92%,55%)]',
            variant === 'error' && 'bg-[hsl(0,84%,65%)]',
            variant === 'info' && 'bg-[hsl(210,100%,65%)]',
            variant === 'brand' && 'bg-[hsl(250,87%,70%)]',
            (!variant || variant === 'default') && 'bg-[hsl(225,10%,60%)]'
          )}
        />
      )}
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { variant: 'success' | 'warning' | 'error' | 'info' | 'default'; label: string }> = {
    COMPLETED: { variant: 'success', label: 'Completed' },
    RUNNING: { variant: 'info', label: 'Running' },
    QUEUED: { variant: 'default', label: 'Queued' },
    FAILED: { variant: 'error', label: 'Failed' },
    CANCELLED: { variant: 'warning', label: 'Cancelled' },
  };

  const { variant, label } = config[status] || { variant: 'default' as const, label: status };

  return (
    <Badge variant={variant} dot>
      {label}
    </Badge>
  );
}
