interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

export default function Badge({ children, color, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full ${className}`}
      style={{
        backgroundColor: color ? `${color}14` : 'var(--gray-100)',
        color: color || 'var(--gray-700)',
        border: `1px solid ${color ? `${color}30` : 'var(--gray-200)'}`,
      }}
    >
      {children}
    </span>
  );
}
