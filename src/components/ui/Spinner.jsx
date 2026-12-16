export default function spinner({ label = 'loading...'}) {
    return (
        <div role="status" className="flex items-center justify-center gap-2 py-6 text-ink-muted">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary-200 border-t-primary-700" />
            <span className="text-sm">{label}</span>
        </div>
    );
}