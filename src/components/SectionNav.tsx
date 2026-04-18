import { BookOpen, Youtube, List, FileText, ClipboardList, BookMarked } from 'lucide-react';

export type SectionId = 'nptel' | 'books' | 'playlists' | 'order' | 'notes' | 'pyqs';

interface NavItem {
  id: SectionId;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { id: 'nptel', label: 'NPTEL Courses', icon: <Youtube className="w-4 h-4" /> },
  { id: 'books', label: 'Standard Books', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'playlists', label: 'YT Playlists', icon: <List className="w-4 h-4" /> },
  { id: 'order', label: 'Study Order', icon: <ClipboardList className="w-4 h-4" /> },
  { id: 'pyqs', label: 'PYQs', icon: <FileText className="w-4 h-4" /> },
  { id: 'notes', label: 'Notes', icon: <BookMarked className="w-4 h-4" /> },
];

interface SectionNavProps {
  active: SectionId;
  onChange: (id: SectionId) => void;
}

export default function SectionNav({ active, onChange }: SectionNavProps) {
  return (
    <div className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-all duration-200 ${
                active === item.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
