import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, id, ...props }, ref) => {
    const baseClasses =
      'flex h-14 w-full rounded-lg border border-border-light bg-white p-4 text-base font-normal text-text-light placeholder:text-text-placeholder-light focus:border-secondary focus:outline-0 focus:ring-2 focus:ring-secondary/50 dark:border-border-dark dark:bg-background-dark dark:text-text-dark dark:placeholder:text-text-placeholder-dark dark:focus:border-secondary';

    const classes = [baseClasses, className].filter(Boolean).join(' ');

    return <input className={classes} ref={ref} id={id} {...props} />;
  }
);

Input.displayName = 'Input';

export { Input };
