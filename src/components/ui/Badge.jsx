export default function Badge({ children, tone = 'neutral'}) {
    const tones = {
        neutral: 'bg-surface-soft text-ink-soft border-surface-border',
    idea: 'bg-primary-50 text-primary-700 border-primary-200',
    project: 'bg-accent-50 text-accent-700 border-accent-200',
    question: 'bg-warning/10 text-warning border-warning/30',
    exchange: 'bg-success/10 text-success border-success/30',
    success: 'bg-success/10 text-success border-success/30',
    };
    return (
        <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${tones[tone] || tones.neutral}`}>
            {children}
        </span>  
      );
}