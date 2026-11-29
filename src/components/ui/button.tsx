import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/src/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[#14171A] text-[#FCFBF8] hover:bg-[#D95D14] active:bg-[#B84B0B]',
        accent:
          'bg-[#D95D14] text-white hover:bg-[#B84B0B] active:bg-[#9A3D08]',
        secondary:
          'bg-[#EAE5DA] text-[#14171A] hover:bg-[#DDD6C7] active:bg-[#CFC6B4]',
        outline:
          'border border-[#14171A] bg-[#FCFBF8] text-[#14171A] hover:bg-[#EAE5DA]',
        ghost:
          'text-[#4B525B] hover:bg-[#EAE5DA] hover:text-[#14171A]',
      },
      size: {
        default: 'min-h-[42px] px-4 py-2',
        sm: 'min-h-[36px] px-3 py-1.5 text-xs',
        lg: 'min-h-[46px] px-5 py-2.5 text-sm',
        icon: 'min-h-[42px] min-w-[42px] p-2',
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
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { buttonVariants };
