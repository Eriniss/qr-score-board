import React from 'react';

export const Button = ({
  children,
  onClick,
  variant = 'default', // 'default', 'primary', 'success', 'warning', 'error'
  type = 'button',
  className = '',
  ...props
}) => {
  const variantClass = variant !== 'default' ? `is-${variant}` : '';

  return (
    <button
      type={type}
      className={`nes-btn ${variantClass} common-button ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};
