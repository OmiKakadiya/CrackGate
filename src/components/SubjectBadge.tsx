import { subjectColors } from '../data/resources';

interface SubjectBadgeProps {
  subject: string;
  size?: 'sm' | 'md';
}

export default function SubjectBadge({ subject, size = 'md' }: SubjectBadgeProps) {
  const color = subjectColors[subject] ?? 'bg-slate-100 text-slate-700';
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1';
  return (
    <span className={`inline-block font-semibold rounded-full ${color} ${sizeClass}`}>
      {subject}
    </span>
  );
}
