import { FileDown, ExternalLink } from 'lucide-react';
import { pyqLink, aptitudeLink } from '../data/resources';

export default function PYQsSection() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1">Previous Year Questions</h2>
        <p className="text-slate-500">All GATE CSE PYQs from 1987 to 2024 in one place</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-blue-200 transition-all duration-200 group">
          <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-blue-100 transition-colors">
            <FileDown className="w-7 h-7 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">GATE CSE PYQs</h3>
          <p className="text-slate-500 text-sm mb-2">1987 – 2024</p>
          <p className="text-slate-600 text-sm mb-6 leading-relaxed">
            Complete collection of all previous year GATE CSE question papers. Essential for practice and understanding exam patterns.
          </p>
          <a
            href={pyqLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105 shadow-sm"
          >
            <ExternalLink className="w-4 h-4" />
            Download PYQs
          </a>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-amber-200 transition-all duration-200 group">
          <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-amber-100 transition-colors">
            <FileDown className="w-7 h-7 text-amber-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Aptitude PYQs</h3>
          <p className="text-slate-500 text-sm mb-2">General Aptitude</p>
          <p className="text-slate-600 text-sm mb-6 leading-relaxed">
            Verbal and numerical aptitude previous year questions. Aptitude section carries 15 marks in GATE — don't ignore it.
          </p>
          <a
            href={aptitudeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105 shadow-sm"
          >
            <ExternalLink className="w-4 h-4" />
            Download Aptitude PYQs
          </a>
        </div>
      </div>
    </div>
  );
}
