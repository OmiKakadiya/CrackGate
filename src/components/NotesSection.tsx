import { BookMarked, ExternalLink } from 'lucide-react';
import { notes } from '../data/resources';

const noteIcons = ['G', 'A', 'P', 'J'];
const noteColors = [
  'bg-blue-50 border-blue-200 text-blue-700',
  'bg-emerald-50 border-emerald-200 text-emerald-700',
  'bg-orange-50 border-orange-200 text-orange-700',
  'bg-cyan-50 border-cyan-200 text-cyan-700',
];

export default function NotesSection() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1">Study Notes</h2>
        <p className="text-slate-500">Community-curated notes for all GATE CSE subjects</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {notes.map((note, i) => (
          <a
            key={i}
            href={note.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md hover:border-blue-200 transition-all duration-200 flex items-center gap-4"
          >
            <div className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center font-black text-lg flex-shrink-0 ${noteColors[i % noteColors.length]}`}>
              <BookMarked className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-700 transition-colors truncate">
                {note.label}
              </p>
              <p className="text-xs text-slate-400 mt-0.5 truncate">{note.url}</p>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors flex-shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
}
