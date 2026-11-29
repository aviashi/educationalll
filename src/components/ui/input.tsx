import * as React from 'react';
import { cn } from '@/src/lib/utils';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          'flex min-h-[44px] w-full rounded-md border border-[#D3CCC0] bg-[#FCFBF8] px-3.5 py-2 text-sm text-[#14171A] placeholder:text-[#68707A] transition-colors duration-150 focus-visible:border-[#14171A] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#D95D14]/40 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';
