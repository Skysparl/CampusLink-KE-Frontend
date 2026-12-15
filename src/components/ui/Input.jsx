import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  { label, error, id, className = '', ...rest }, ref
) {
  const inputId = id || `input-${label?.replace(/\s+/g, '-').toLowerCase()}`;
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-ink-soft">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`rounded-lg border px-3 py-2 text-sm bg-surface ${
          error ? 'border-danger' : 'border-surface-border'
        } focus:border-primary-500 ${className}`}
        {...rest}
      />
      {error && (
        <span id={`${inputId}-error`} className="text-xs text-danger">{error}</span>
      )}
    </div>
  );
});

export default Input;