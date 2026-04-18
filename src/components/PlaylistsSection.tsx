import { Youtube } from 'lucide-react';
import { youtubePlaylists } from '../data/resources';
import SubjectBadge from './SubjectBadge';
import LinkButton from './LinkButton';

export default function PlaylistsSection() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1">YouTube Playlists</h2>
        <p className="text-slate-500">Curated YouTube playlists for every GATE CSE subject</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {youtubePlaylists.map((item) => (
          <div
            key={item.subject}
            className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md hover:border-red-200 transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-4">
              <SubjectBadge subject={item.subject} />
              <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded-full">
                <Youtube className="w-3 h-3 text-red-400" />
                {item.links.length} playlist{item.links.length > 1 ? 's' : ''}
              </div>
            </div>
            <div className="space-y-2">
              {item.links.map((link, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-red-50 text-red-500 text-xs font-bold rounded flex items-center justify-center flex-shrink-0">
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
