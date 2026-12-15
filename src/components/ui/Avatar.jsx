export default function Avatar({ name = '', size = 'md', src }) {
    const initials = name.split('')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || '?'

    const sizes = {
        sm: 'h-8 w-8 text-xs',
        md: 'h-10 w-10 text-sm',
        lg: 'h-16 w-16 text-lg',
    };

    if (src) {
        return (
            <img
            src={src}
            alt={name}
            className={`rounded-full object-cover ${sizes[size]}`}
            />
        );
    }
    return (
        <span
        aria-label={name}
        className={`inline-flex items-center justify-center rounded-full bg-primary-100 font-semibold text-primary-800 ${sizes[sizes]}`}
        >
            {initials}
        </span>
    );
} 