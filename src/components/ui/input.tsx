import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, icon, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[hsl(225,10%,60%)]"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(225,10%,42%)]">
              {icon}
            </div>
          )}
          <input
            type={type}
            id={inputId}
            className={cn(
              'flex h-10 w-full rounded-lg border border-[hsl(225,10%,18%)] bg-[hsl(225,12%,10%)] px-3 py-2 text-sm text-[hsl(0,0%,95%)] transition-all duration-200',
              'placeholder:text-[hsl(225,10%,42%)]',
              'hover:border-[hsl(225,10%,25%)]',
              'focus:border-[hsl(250,87%,63%)] focus:outline-none focus:ring-1 focus:ring-[hsl(250,87%,63%)]',
              'disabled:cursor-not-allowed disabled:opacity-50',
              icon && 'pl-10',
              error && 'border-[hsl(0,84%,60%)] focus:border-[hsl(0,84%,60%)] focus:ring-[hsl(0,84%,60%)]',
              className
            )}
            ref={ref}
            {...props}
          />
        </div>
        {error && (
          <p className="text-xs text-[hsl(0,84%,60%)] slide-in-up">{error}</p>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';

export { Input };
