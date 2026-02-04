import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonStyles = cva(
  'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
  {
    variants: {
      variant: {
        primary: 'bg-brand-500 text-white hover:bg-brand-700',
        ghost: 'bg-white text-brand-700 hover:bg-brand-50 border border-brand-100'
      }
    },
    defaultVariants: {
      variant: 'primary'
    }
  }
);

export const Button = ({
  className,
  variant,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' }) => (
  <button className={cn(buttonStyles({ variant }), className)} {...props} />
);
