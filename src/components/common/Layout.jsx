import React from 'react';

export const Layout = ({ children, className = '' }) => {
  return (
    <div className="App">
      <div className={`App-body ${className}`}>
        {children}
      </div>
    </div>
  );
};
