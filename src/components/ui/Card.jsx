export default function card({ children, className = '', as: Tag = 'div' }) {
    return <Tag className={`surface-card p-4 sm:p-5 ${className}`}>{children}</Tag>;
}
