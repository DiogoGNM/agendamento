import React from 'react';

type HeaderProps = {
  title: string;
  leftAction?: React.ReactNode;
  rightAction?: React.ReactNode;
};

const Header: React.FC<HeaderProps> = ({ title, leftAction, rightAction }) => {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-gray-200/80 bg-background-light/80 px-4 backdrop-blur-sm dark:border-gray-800/80 dark:bg-background-dark/80">
      <div className="flex h-10 w-10 items-center justify-start">
        {leftAction}
      </div>
      <h1 className="flex-1 text-center text-lg font-bold text-gray-900 dark:text-gray-100">
        {title}
      </h1>
      <div className="flex h-10 w-10 items-center justify-end">
        {rightAction}
      </div>
    </header>
  );
};

export { Header };
