interface ChipProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function Chip({ children, icon, active = false, onClick, className = '' }: ChipProps) {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-full
        transition-all cursor-pointer border
        ${active
          ? 'bg-accent-50 text-accent-700 border-accent-200 shadow-xs'
          : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
        }
        ${className}
      `}
    >
      {icon && <span className="text-base">{icon}</span>}
      {children}
    </button>
  );
}
