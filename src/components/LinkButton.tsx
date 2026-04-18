import { ExternalLink } from 'lucide-react';

interface LinkButtonProps {
  href: string;
  label: string;
  variant?: 'primary' | 'ghost';
}

export default function LinkButton({ href, label, variant = 'ghost' }: LinkButtonProps) {
  if (variant === 'primary') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200 hover:scale-105 shadow-sm"
      >
        <ExternalLink className="w-3.5 h-3.5" />
        {label}
      </a>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors duration-150 group"
    >
      <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
      {label}
    </a>
  );
}
