import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { standardBooks } from '../data/resources';
import SubjectBadge from './SubjectBadge';

const subjects = [...new Set(standardBooks.map((b) => b.subject))];

export default function BooksSection() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1">Standard Books</h2>
        <p className="text-slate-500">Recommended textbooks with relevant chapters for each subject</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {subjects.map((subject) => {
          const books = standardBooks.filter((b) => b.subject === subject);
          const isOpen = expanded === subject;
          return (
            <div
              key={subject}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-all duration-200"
            >
              <button
                className="w-full flex items-center justify-between px-5 py-4 text-left"
                onClick={() => setExpanded(isOpen ? null : subject)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                  </div>
                  <SubjectBadge subject={subject} />
                  <span className="text-sm text-slate-500">{books.length} book{books.length > 1 ? 's' : ''}</span>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>
              {isOpen && (
                <div className="px-5 pb-5 border-t border-slate-100 pt-4 space-y-4">
                  {books.map((book, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-1 bg-blue-200 rounded-full flex-shrink-0"></div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{book.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{book.authors}</p>
                        {book.chapters && (
                          <p className="text-xs text-blue-600 mt-1 font-medium">Chapters: {book.chapters}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
