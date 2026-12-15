export default function Button({
  children, variant = 'primary', size = 'md',
  type = 'button', className = '', ...rest
}) {
  const variants = {
    primary: 'bg-primary-700 text-white hover:bg-primary-800',
    accent: 'bg-accent-500 text-white hover:bg-accent-600',
    outline: 'border border-primary-700 text-primary-700 hover:bg-primary-50',
    ghost: 'text-ink-soft hover:bg-surface-border',
    danger: 'bg-danger text-white hover:opacity-90',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  };
  return (
    <button
      type={type}
      className={`btn-base ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}