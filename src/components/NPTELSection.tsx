import { Play } from 'lucide-react';
import { nptelCourses } from '../data/resources';
import SubjectBadge from './SubjectBadge';
import LinkButton from './LinkButton';

export default function NPTELSection() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1">NPTEL Courses</h2>
        <p className="text-slate-500">High-quality lecture series from IIT professors via NPTEL</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {nptelCourses.map((course) => (
          <div
            key={course.subject}
            className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md hover:border-blue-200 transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-4">
              <SubjectBadge subject={course.subject} />
              <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center group-hover:bg-red-100 transition-colors">
                <Play className="w-4 h-4 text-red-500" />
              </div>
            </div>
            <div className="space-y-2">
              {course.links.map((link, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-slate-100 text-slate-500 text-xs font-bold rounded flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <LinkButton href={link.url} label={link.label} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
