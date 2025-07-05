import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(250,87%,63%)] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(225,15%,6%)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[hsl(250,87%,63%)] text-white hover:bg-[hsl(250,87%,70%)] shadow-md hover:shadow-lg hover:shadow-[hsl(250,87%,63%)]/20 active:scale-[0.98]',
        destructive:
          'bg-[hsl(0,84%,60%)] text-white hover:bg-[hsl(0,84%,55%)] shadow-md active:scale-[0.98]',
        outline:
          'border border-[hsl(225,10%,18%)] bg-transparent text-[hsl(0,0%,95%)] hover:bg-[hsl(225,12%,17%)] hover:border-[hsl(225,10%,25%)]',
        secondary:
          'bg-[hsl(225,12%,15%)] text-[hsl(0,0%,95%)] hover:bg-[hsl(225,12%,20%)] border border-[hsl(225,10%,18%)]',
        ghost:
          'text-[hsl(225,10%,60%)] hover:text-[hsl(0,0%,95%)] hover:bg-[hsl(225,12%,17%)]',
        link: 'text-[hsl(250,87%,63%)] underline-offset-4 hover:underline',
        success:
          'bg-[hsl(160,84%,39%)] text-white hover:bg-[hsl(160,84%,35%)] shadow-md active:scale-[0.98]',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-12 rounded-lg px-6 text-base',
        xl: 'h-14 rounded-xl px-8 text-lg',
        icon: 'h-10 w-10',
        'icon-sm': 'h-8 w-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg
            className="h-4 w-4 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
