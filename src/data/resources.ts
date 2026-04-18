export const subjects = [
  'OS',
  'COA',
  'CN',
  'DBMS',
  'CD',
  'TOC',
  'C',
  'DS',
  'Algo',
  'DL',
  'DM',
  'EM (LA)',
  'EM (Probability)',
  'EM (Calculus)',
] as const;

export type Subject = (typeof subjects)[number];

export const subjectColors: Record<string, string> = {
  OS: 'bg-blue-100 text-blue-800',
  COA: 'bg-cyan-100 text-cyan-800',
  CN: 'bg-teal-100 text-teal-800',
  DBMS: 'bg-emerald-100 text-emerald-800',
  CD: 'bg-green-100 text-green-800',
  TOC: 'bg-lime-100 text-lime-800',
  C: 'bg-yellow-100 text-yellow-800',
  DS: 'bg-orange-100 text-orange-800',
  Algo: 'bg-red-100 text-red-800',
  DL: 'bg-rose-100 text-rose-800',
  DM: 'bg-sky-100 text-sky-800',
  'EM (LA)': 'bg-indigo-100 text-indigo-800',
  'EM (Probability)': 'bg-violet-100 text-violet-800',
  'EM (Calculus)': 'bg-fuchsia-100 text-fuchsia-800',
};

export const nptelCourses: {
  subject: string;
  links: { label: string; url: string }[];
}[] = [
  {
    subject: 'OS',
    links: [
      {
        label: 'NPTEL OS Playlist 1',
        url: 'https://www.youtube.com/watch?v=z3Nw5o9dS7Q&list=PLsylUObW5M3CAGT6OdubyH6FztKfJCcFB',
      },
      {
        label: 'NPTEL OS Playlist 2',
        url: 'https://www.youtube.com/watch?v=aCJ3YgoolHQ&list=PLDW872573QAb4bj0URobvQTD41IV6gRkx',
      },
    ],
  },
  {
    subject: 'COA',
    links: [
      {
        label: 'NPTEL COA Playlist',
        url: 'https://www.youtube.com/playlist?list=PL2F82ECDF8BB71B0C',
      },
    ],
  },
  {
    subject: 'CN',
    links: [
      {
        label: 'NPTEL CN Playlist 1',
        url: 'https://www.youtube.com/playlist?list=PLbRMhDVUMngf-peFloB7kyiA40EptH1up',
      },
      {
        label: 'NPTEL CN Playlist 2',
        url: 'https://www.youtube.com/playlist?list=PL-bZp8Qhr-SaCXZb_CXcDq9UcvfrTcnHw',
      },
    ],
  },
  {
    subject: 'DBMS',
    links: [
      {
        label: 'NPTEL DBMS Playlist',
        url: 'https://www.youtube.com/playlist?list=PL-wVMhlYPDDkRQ0XrQ8IuslSiAWPpSfuJ',
      },
    ],
  },
  {
    subject: 'CD',
    links: [
      {
        label: 'NPTEL CD Playlist',
        url: 'https://www.youtube.com/playlist?list=PL54i8TI-dREaHgsBFNalWnz-bC9CZkOBb',
      },
    ],
  },
  {
    subject: 'TOC',
    links: [
      {
        label: 'NPTEL TOC Playlist',
        url: 'https://www.youtube.com/playlist?list=PLbRMhDVUMngcwWkzVTm_kFH6JW4JCtAUM',
      },
    ],
  },
  {
    subject: 'C',
    links: [
      {
        label: 'NPTEL C Playlist',
        url: 'https://www.youtube.com/playlist?list=PLEAYkSg4uSQ2k6GwNhpgSHodGT8wfvgwu',
      },
    ],
  },
  {
    subject: 'DS',
    links: [
      {
        label: 'NPTEL DS Playlist',
        url: 'https://www.youtube.com/playlist?list=PLBF3763AF2E1C572F',
      },
    ],
  },
  {
    subject: 'Algo',
    links: [
      {
        label: 'NPTEL Algo Playlist',
        url: 'https://www.youtube.com/playlist?list=PL7DC83C6B3312DF1E',
      },
    ],
  },
  {
    subject: 'DL',
    links: [
      {
        label: 'NPTEL DL Playlist',
        url: 'https://www.youtube.com/playlist?list=PL803563859BF7ED8C',
      },
    ],
  },
  {
    subject: 'DM',
    links: [
      {
        label: 'NPTEL DM Playlist',
        url: 'https://www.youtube.com/playlist?list=PLgMDNELGJ1Ca7hpEIYtWvMXKcTx88OD2O',
      },
    ],
  },
  {
    subject: 'EM (LA)',
    links: [
      {
        label: 'NPTEL EM Linear Algebra',
        url: 'https://www.youtube.com/playlist?list=PLFW6lRTa1g80fZ1giRbqbe_XdXPdkkyqY',
      },
    ],
  },
  {
    subject: 'EM (Probability)',
    links: [
      {
        label: 'NPTEL EM Probability',
        url: 'https://www.youtube.com/playlist?list=PLyqSpQzTE6M_JcleDbrVyPnE0PixKs2JE',
      },
    ],
  },
  {
    subject: 'EM (Calculus)',
    links: [
      {
        label: 'NPTEL EM Calculus',
        url: 'https://www.youtube.com/playlist?list=PLEAYkSg4uSQ0q9CDkHkJGdUTQOgH1DLDj',
      },
    ],
  },
];

export const standardBooks: {
  subject: string;
  title: string;
  authors: string;
  chapters?: string;
}[] = [
  {
    subject: 'C',
    title: 'The C Programming Language',
    authors: 'Brian Kernighan and Dennis Ritchie',
    chapters: 'Ch 1-8',
  },
  {
    subject: 'DS',
    title: 'Data Structures And Algorithms',
    authors: 'Narasimha Karumanchi',
  },
  {
    subject: 'Algo',
    title: 'Introduction to Algorithms (CLRS, 3E)',
    authors: 'Cormen, Leiserson, Rivest, Stein',
    chapters:
      'Ch 1-4, 6-9, 10, 11.1-11.4, 12.1-21.3, 15, 16.1-16.3, 17, 21-25.2',
  },
  {
    subject: 'Algo',
    title: 'Algorithm Design',
    authors: 'Jon Kleinberg and Éva Tardos',
    chapters: 'Ch 1-6',
  },
  {
    subject: 'DL',
    title: 'Digital Logic And Computer Design',
    authors: 'M. Morris Mano',
    chapters: 'Ch 1.1-1.8, 2.1-2.7, 3-7',
  },
  {
    subject: 'COA',
    title: 'Computer Organisation',
    authors: 'Carl Hamacher',
    chapters:
      'Ch 1.6, 2.1-2.5, 2.9, 2.10, 4.1-4.2, 4.4-4.6, 5.1, 5.2, 5.4-5.8, 5.9.1, 6.1-6.4, 6.7.1, 7, 8.1-8.5, 8.8',
  },
  {
    subject: 'CN',
    title: 'Data Communication and Networking',
    authors: 'Forouzan',
    chapters:
      'Ch 1.1-1.3, 2, 3.6, 8-10, 11.1-2, 12, 13.1-13.2, 17.1, 18-19.2, 20-21.2, 23-24.3, 25.1-25.2, 26',
  },
  {
    subject: 'OS',
    title: 'Operating System Concepts',
    authors: 'Silberschatz and Galvin',
    chapters:
      'Ch 2.1-2.5, 3, 4.1-4.3, 4.6, 5.1-5.3, 6.1-6.10, 7, 8.1-8.6, 9.1-9.6, 9.9, 10, 11.1-11.5, 12.1-12.6',
  },
  {
    subject: 'DBMS',
    title: 'Database System Concepts',
    authors: 'Korth and Sudarshan',
  },
  {
    subject: 'TOC',
    title: 'An Introduction to Formal Languages and Automata (6E)',
    authors: 'Peter Linz',
    chapters: 'Ch 1.2, 1.3, 2-12, Appendix-A',
  },
  {
    subject: 'CD',
    title: 'Principles of Compiler Design',
    authors: 'Alfred Aho and Jeffrey Ullman',
  },
  {
    subject: 'EM (LA)',
    title: 'Introduction to Probability Models',
    authors: 'Sheldon M. Ross',
  },
  {
    subject: 'DM',
    title: 'Discrete Mathematics and Its Applications (Indian 7E)',
    authors: 'Kenneth H. Rosen',
    chapters: 'Ch 1, 2, 4-8, 11.1-11.3',
  },
  {
    subject: 'DM',
    title: 'Discrete Mathematics with Applications (4E)',
    authors: 'Susanna S. Epp',
    chapters:
      'Ch 1, 2.1-2.3, 3, 4 (optional), 5.1, 5.5-5.7, 6-10, 11-12 (optional)',
  },
];

export const youtubePlaylists: {
  subject: string;
  links: { label: string; url: string }[];
}[] = [
  {
    subject: 'OS',
    links: [
      {
        label: 'OS Playlist 1',
        url: 'https://www.youtube.com/playlist?list=PLG9aCp4uE-s17rFjWM8KchGlffXgOzzVP',
      },
      {
        label: 'OS Playlist 2',
        url: 'https://www.youtube.com/playlist?list=PLmXKhU9FNesSFvj6gASuWmQd23Ul5omtD',
      },
      {
        label: 'OS Playlist 3',
        url: 'https://www.youtube.com/watch?v=AAJGYm-cGl4&list=PLOG_8OlGMp71fqkHNSB5hIW9lgTQDH2Ks',
      },
    ],
  },
  {
    subject: 'COA',
    links: [
      {
        label: 'COA Playlist 1',
        url: 'https://www.youtube.com/playlist?list=PLG9aCp4uE-s0xddCBjwMDnEVyc523WbA2',
      },
      {
        label: 'COA Playlist 2',
        url: 'https://www.youtube.com/watch?v=yrRpPEXkAgg&list=PLIPZ2_p3RNHjMdZR3GYQ2KZio0NKczrik',
      },
      {
        label: 'COA Playlist 3',
        url: 'https://www.youtube.com/live/nGLphtUUlxM?si=_u1U8NsqXOkZTcDL',
      },
    ],
  },
  {
    subject: 'CN',
    links: [
      {
        label: 'CN Playlist 1',
        url: 'https://www.youtube.com/playlist?list=PLC36xJgs4dxHT-TxTy3U1slr5RaBJGaLd',
      },
      {
        label: 'CN Playlist 2',
        url: 'https://www.youtube.com/watch?v=3SbtNuK5YZ8&list=PLOG_8OlGMp73hMyn-WX1M2Q4ON98DmaRq',
      },
      {
        label: 'CN Playlist 3',
        url: 'https://www.youtube.com/playlist?list=PLIPZ2_p3RNHim3NUSNOb7ffyhaE5MSkmE',
      },
    ],
  },
  {
    subject: 'DBMS',
    links: [
      {
        label: 'DBMS Playlist 1',
        url: 'https://www.youtube.com/playlist?list=PLmXKhU9FNesR1rSES7oLdJaNFgmuj0SYV',
      },
      {
        label: 'DBMS Playlist 2',
        url: 'https://www.youtube.com/playlist?list=PLIPZ2_p3RNHh3otU-TnAK-GkqrvvOO33C',
      },
      {
        label: 'DBMS Playlist 3',
        url: 'https://www.youtube.com/watch?v=M5CTQnyGZCg&list=PLnUtjh6tj7_9ktfjywKLEOj_Fm68mQ5aR',
      },
    ],
  },
  {
    subject: 'CD',
    links: [
      {
        label: 'CD Playlist 1',
        url: 'https://www.youtube.com/playlist?list=PLC36xJgs4dxGCgQEpXPlP80EMo0kgsJCo',
      },
      {
        label: 'CD Playlist 2',
        url: 'https://www.youtube.com/playlist?list=PLIPZ2_p3RNHjy3eH_qRImIs5dVUTpr9ga',
      },
      {
        label: 'CD Playlist 3',
        url: 'https://www.youtube.com/playlist?list=PLIPZ2_p3RNHj8kDhh1OCIzEha8qhzfe1f',
      },
    ],
  },
  {
    subject: 'TOC',
    links: [
      {
        label: 'TOC Playlist 1',
        url: 'https://www.youtube.com/playlist?list=PLC36xJgs4dxGvebewU4z2CZYo-8nB93E7',
      },
      {
        label: 'TOC Playlist 2',
        url: 'https://www.youtube.com/playlist?list=PLIPZ2_p3RNHhXeEdbXsi34ePvUjL8I-Q9',
      },
      {
        label: 'TOC Playlist 3',
        url: 'https://www.youtube.com/watch?v=YjcAqvRuPuA&list=PLEBuowGoCtr3FmooUpB616CIwkKZMJc8v',
      },
    ],
  },
  {
    subject: 'C',
    links: [
      {
        label: 'C Playlist 1',
        url: 'https://www.youtube.com/playlist?list=PLC36xJgs4dxG-IqARhc23jYTDMYt7yvZP',
      },
      {
        label: 'C Playlist 2',
        url: 'https://www.youtube.com/watch?v=3sL6kaSE658&list=PLOG_8OlGMp73lsUhx_1i6nnS0RPgetrbG',
      },
      {
        label: 'C Playlist 3',
        url: 'https://www.youtube.com/watch?v=veySA5wUKPU&list=PLnPUHuqVn2sdx2Iu15UoXB7IVuh_5darM',
      },
    ],
  },
  {
    subject: 'DS',
    links: [
      {
        label: 'DS Playlist 1',
        url: 'https://www.youtube.com/playlist?list=PLEVDNf7p-wYyh712BgmW9UGrAc88bl3OF',
      },
      {
        label: 'DS Playlist 2',
        url: 'https://www.youtube.com/watch?v=8tPqBc8_BHE&list=PLnUtjh6tj7_-x3sAOri4sLq8egYlZ5fmL',
      },
      {
        label: 'DS Playlist 3',
        url: 'https://www.youtube.com/watch?v=dBe1EnUpBaA&list=PLC36xJgs4dxFCQVvjMrrjcY3XrcMm2GHy',
      },
      {
        label: 'DS Playlist 4',
        url: 'https://www.youtube.com/watch?v=SgIpsDcoslo&list=PLG9aCp4uE-s269TRW1zCAy9MiiTUxgyKU',
      },
    ],
  },
  {
    subject: 'Algo',
    links: [
      {
        label: 'Algo Playlist 1',
        url: 'https://www.youtube.com/watch?v=dBe1EnUpBaA&list=PLC36xJgs4dxFCQVvjMrrjcY3XrcMm2GHy',
      },
      {
        label: 'Algo Playlist 2',
        url: 'https://www.youtube.com/playlist?list=PLIPZ2_p3RNHjUCHdJp-_soSSmhgmO4i0T',
      },
      {
        label: 'Algo Playlist 3',
        url: 'https://www.youtube.com/watch?v=u1r1bm6fKhw&list=PLnPUHuqVn2sfYjthUZyeC5XIizPbZR-Vq',
      },
    ],
  },
  {
    subject: 'DL',
    links: [
      {
        label: 'DL Playlist 1',
        url: 'https://www.youtube.com/playlist?list=PLR7krO3VHssS2rKksstCXwB5B13CXcQqd',
      },
      {
        label: 'DL Playlist 2',
        url: 'https://www.youtube.com/watch?v=fHLYtpGhlX0&list=PLC36xJgs4dxEErKQZ7xFxat8oh4OepU34',
      },
    ],
  },
  {
    subject: 'DM',
    links: [
      {
        label: 'DM Free Lectures (Go Classes)',
        url: 'https://www.youtube.com/playlist?list=PLC36xJgs4dxEYmhzVBW7nBdftFZ4xmiF1',
      },
    ],
  },
  {
    subject: 'EM (LA)',
    links: [
      {
        label: 'EM Linear Algebra (Go Classes)',
        url: 'https://www.youtube.com/playlist?list=PLQtV9njJ9uymo0SRigEcNEL8JIimQ5zLg',
      },
    ],
  },
  {
    subject: 'EM (Probability)',
    links: [
      {
        label: 'EM Probability (Go Classes)',
        url: 'https://www.youtube.com/playlist?list=PLQtV9njJ9uymo0SRigEcNEL8JIimQ5zLg',
      },
    ],
  },
  {
    subject: 'EM (Calculus)',
    links: [
      {
        label: 'EM Calculus (Go Classes)',
        url: 'https://www.youtube.com/playlist?list=PLQtV9njJ9uymo0SRigEcNEL8JIimQ5zLg',
      },
    ],
  },
];

export const studyOrder = [
  { group: 'Foundation', subjects: ['DM', 'EM', 'Aptitude'] },
  { group: 'Programming', subjects: ['C', 'DS', 'Algo'] },
  { group: 'Hardware', subjects: ['DL', 'OS', 'COA'] },
  { group: 'Theory', subjects: ['TOC', 'CD'] },
  { group: 'Systems', subjects: ['DBMS', 'CN'] },
];

export const notes = [
  {
    label: 'GATE Notes (Google Docs)',
    url: 'https://docs.google.com/document/d/1HgU1sGOb-mz_SBv-QYSMkNR79lf5zbfOiUlF14-I08c/edit?tab=t.0',
  },
  {
    label: 'Ankur Gupta Notes (GitHub)',
    url: 'https://github.com/baquer/GATE-and-CSE-Resources-for-Students/tree/master/AnkurGuptaNotes',
  },
  {
    label: 'GATE CSE Notes by Priyanshuu (GitHub)',
    url: 'https://github.com/Priyanshuu-2109/GATE-CSE-notes',
  },
];

export const pyqLink =
  'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2025';
export const aptitudeLink =
  'https://github.com/GATEOverflow/GO-PDFs/releases/tag/aptitude';

export const socialLinks = {
  youtube: 'https://www.youtube.com/@omi_iitb',
  linkedin: 'https://www.linkedin.com/in/omi-kakadiya-bbb17b208/',
  instagram: 'https://instagram.com/kakadiya.iitb',
};
