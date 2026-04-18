import { Youtube, Linkedin, Instagram, Award } from 'lucide-react';
import { socialLinks } from '../data/resources';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-400 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400 rounded-full filter blur-3xl"></div>
      </div>
      <div className="relative max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium px-4 py-2 rounded-full mb-6">
          <Award className="w-4 h-4" />
          Let's Crack Gate Together
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tight">
          GATE CSE
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            Free Resources
          </span>
        </h1>
        <p className="text-slate-300 text-lg md:text-xl mb-2">
          Curated by{' '}
          <span className="text-white font-semibold">
            Omi Kakadiya Air 151 - IITB
          </span>
        </p>
        <p className="text-slate-400 text-base mb-10">
          NPTEL courses, standard books, YouTube playlists, PYQs & notes — all
          in one place
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <a
            href={socialLinks.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-medium px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg shadow-red-900/30"
          >
            <Youtube className="w-5 h-5" />
            YouTube
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg shadow-blue-900/30"
          >
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </a>
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-orange-400 hover:from-pink-400 hover:to-orange-300 text-white font-medium px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg shadow-pink-900/30"
          >
            <Instagram className="w-5 h-5" />
            Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
