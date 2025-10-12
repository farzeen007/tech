'use client';

import React, { FC, ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  arrow?: boolean;
}

const VARIANT_CLASSES = {
  primary: 'premium-3d-btn', // We'll handle gradient in CSS
  secondary: 'bg-blue-600 text-white hover:bg-blue-700', // Optional: can define secondary gradient
  outline: 'bg-transparent text-gray-700 border border-blue-900 hover:text-white',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-4 py-4 text-base',
  lg: 'px-10 py-5 text-lg',
};

const Button: FC<ButtonProps> = ({
  href,
  onClick,
  disabled,
  children,
  variant = 'secondary',
  size = 'md',
  className = '',
  arrow = true,
}) => {
  const baseClasses = `relative overflow-hidden cursor-pointer w-fit inline-flex rounded-md items-center justify-center group transition-transform duration-300  ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`;

  const arrowClasses = 'w-5 h-5 transition-transform duration-500 -rotate-45 group-hover:rotate-0 ms-3';

  const content = (
    <>
      {/* Edge Highlights */}
      <div className="edge-left" />
      {/* Inner Shadow Glow */}
      <div className="inner-glow" />

      {/* Button Content */}
      <span className="relative z-10">
        {children}
      </span>
        {arrow && (
          <Image
            src="/icons/rightarrow.png"
            alt="arrow"
            width={100}
            height={100}
            className={arrowClasses}
          />
        )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses} disabled={disabled}>
      {content}
    </button>
  );
};

export default Button;
