import type { HTMLAttributes } from 'react';

export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={['rounded-md border shadow-sm shadow-black/5', className].join(' ')}
      {...props}
    />
  );
}
