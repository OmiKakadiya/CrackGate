import { useState } from 'react';
import Hero from './components/Hero';
import SectionNav, { SectionId } from './components/SectionNav';
import NPTELSection from './components/NPTELSection';
import BooksSection from './components/BooksSection';
import PlaylistsSection from './components/PlaylistsSection';
import OrderSection from './components/OrderSection';
import PYQsSection from './components/PYQsSection';
import NotesSection from './components/NotesSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('nptel');

  return (
    <div className="min-h-screen bg-slate-50">
      <Hero />
      <SectionNav active={activeSection} onChange={setActiveSection} />
      <main className="max-w-6xl mx-auto px-4 py-10">
        {activeSection === 'nptel' && <NPTELSection />}
        {activeSection === 'books' && <BooksSection />}
        {activeSection === 'playlists' && <PlaylistsSection />}
        {activeSection === 'order' && <OrderSection />}
        {activeSection === 'pyqs' && <PYQsSection />}
        {activeSection === 'notes' && <NotesSection />}
      </main>
      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>Made by <span className="font-semibold text-slate-700">Omi Kakadiya</span> — AIR 151, IIT Bombay</p>
          <p>GATE CSE Free Resources</p>
        </div>
      </footer>
    </div>
  );
}
