import React from 'react';

export const Select = ({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = 'Select...',
  className = '',
  ...props
}) => {
  return (
    <>
      {label && <div className='common-label'>{label}</div>}
      <div className="nes-select common-select">
        <select
          name={name}
          value={value}
          onChange={onChange}
          className={`common-select-box ${className}`}
          {...props}
        >
          <option value="" disabled hidden>{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </>
  );
};
