import React from 'react';

export const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  className = '',
  ...props
}) => {
  return (
    <>
      {label && <div className='common-label'>{label}</div>}
      <div className="nes-field common-input">
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`nes-input common-input-box ${className}`}
          {...props}
        />
      </div>
    </>
  );
};
