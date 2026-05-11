import type { ButtonHTMLAttributes } from 'react';

const variants = {
  primary:
    'border-transparent bg-[var(--accent)] text-white hover:bg-[var(--accent-strong)] focus-visible:outline-[var(--accent)]',
  secondary:
    'border-[var(--line)] bg-white text-[var(--foreground)] hover:border-[var(--accent)] focus-visible:outline-[var(--accent)]',
  ghost:
    'border-transparent bg-transparent text-[var(--foreground)] hover:bg-white focus-visible:outline-[var(--accent)]'
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
}

export function Button({ className = '', type = 'button', variant = 'primary', ...props }: ButtonProps) {
  return (
    <button
      className={[
        'inline-flex min-h-10 items-center justify-center rounded-md border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        className
      ].join(' ')}
      type={type}
      {...props}
    />
  );
}
