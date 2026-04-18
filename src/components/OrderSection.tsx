import { ArrowRight } from 'lucide-react';
import { studyOrder } from '../data/resources';
import SubjectBadge from './SubjectBadge';

const groupColors: Record<string, { bg: string; border: string; num: string }> = {
  Foundation: { bg: 'bg-amber-50', border: 'border-amber-200', num: 'bg-amber-500' },
  Programming: { bg: 'bg-blue-50', border: 'border-blue-200', num: 'bg-blue-500' },
  Hardware: { bg: 'bg-cyan-50', border: 'border-cyan-200', num: 'bg-cyan-500' },
  Theory: { bg: 'bg-emerald-50', border: 'border-emerald-200', num: 'bg-emerald-500' },
  Systems: { bg: 'bg-slate-50', border: 'border-slate-200', num: 'bg-slate-500' },
};

export default function OrderSection() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1">Recommended Study Order</h2>
        <p className="text-slate-500">Suggested sequence to maximize learning efficiency for GATE CSE</p>
      </div>

      <div className="flex flex-col gap-4">
        {studyOrder.map((group, index) => {
          const colors = groupColors[group.group] ?? { bg: 'bg-slate-50', border: 'border-slate-200', num: 'bg-slate-500' };
          return (
            <div
              key={group.group}
              className={`rounded-xl border ${colors.border} ${colors.bg} p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4`}
            >
              <div className={`w-8 h-8 ${colors.num} text-white text-sm font-black rounded-lg flex items-center justify-center flex-shrink-0`}>
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">
                  Phase {index + 1} — {group.group}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {group.subjects.map((subject, si) => (
                    <div key={subject} className="flex items-center gap-2">
                      <SubjectBadge subject={subject} size="sm" />
                      {si < group.subjects.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-5">
        <p className="text-sm text-blue-800 font-medium mb-1">Pro Tip</p>
        <p className="text-sm text-blue-700">
          Start with Discrete Mathematics and Engineering Mathematics as they form the theoretical foundation.
          Then move through programming, hardware, and systems in the order shown above for the best results.
        </p>
      </div>
    </div>
  );
}
