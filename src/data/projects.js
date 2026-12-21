// ─────────────────────────────────────────────────────────────
// Projects. To add one, copy this template into the array below.
// Only slug, title, summary and tech are required. Every other field
// can be left out entirely and the site handles it.
//
// {
//   slug: 'my-project',            // unique, lowercase-with-dashes; future URL: /projects/my-project
//   title: 'My Project',
//   summary: 'One or two sentences about what it is.',
//   tech: ['React', 'Node'],
//
//   // ── optional ──
//   tagline: 'Short pitch shown on featured cards',
//   highlights: ['What you built', 'What was hard'],
//   category: 'personal',          // 'personal' | 'coursework'  (powers the filters)
//   course: 'CSE 214',             // for coursework; shown as the card label
//   context: 'Hackathon',          // optional label override
//   languages: ['Java'],           // filter chips; worked out from `tech` if left out
//   status: 'in-progress',         // 'complete' | 'in-progress' | 'archived'
//   featured: true,                // large card at the top of Projects
//   date: '2026-10',               // 'YYYY' or 'YYYY-MM'
//   github: 'https://github.com/benshi-jar/my-project',
//   demo: 'https://...',
//   images: [                      // files go in public/images/projects/; first one is the card image
//     { src: '/images/projects/my-project.png', alt: 'What the screenshot shows', caption: '...' },
//   ],
//   details: {                     // for a future /projects/my-project page
//     overview: 'A longer write-up...',
//     architecture: { image: '/images/projects/my-project-arch.png', caption: '...' },
//     sections: [{ heading: 'How it works', body: '...' }],
//     challenges: ['...'],
//     lessons: ['...'],
//   },
// },
// ─────────────────────────────────────────────────────────────

export const projects = [
  {
    slug: 'claim-investigator',
    title: 'Claim Investigator',
    tagline: 'Investigate claims, not verdicts.',
    summary:
      'A Chrome extension that lets you highlight a claim on any webpage and investigate it with external evidence, source tracing, context and uncertainty, instead of relying on an AI-generated verdict alone.',
    highlights: [
      'Highlight a claim on any page to start an investigation',
      'Surfaces evidence, sources and uncertainty rather than a single verdict',
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'Chrome Extension APIs'],
    category: 'personal',
    status: 'in-progress',
    featured: true,
    // No screenshot yet; the card shows a placeholder frame until one is added here.
  },
  {
    slug: 'practice-ledger',
    title: 'Practice Ledger',
    tagline: 'Track coding practice with structured sessions and persistent data.',
    summary:
      'A Java/Swing desktop app to log coding practice, with topic filters, sorting, and total-time stats.',
    highlights: [
      "Saves to JSON with Gson; save/load checks confirm a broken or missing file can't replace good data",
      "Immutable sessions with stable IDs, so sorting or deleting never changes an entry's identity",
    ],
    tech: ['Java', 'Swing', 'Gson'],
    category: 'personal',
    status: 'complete',
    featured: true,
    github: 'https://github.com/benshi-jar/practice-ledger',
    images: [
      {
        src: '/images/projects/practice-ledger.png',
        alt: 'Practice Ledger window showing a table of four coding sessions with topic and minutes, and totals at the bottom',
        width: 883,
        height: 559,
      },
    ],
  },
  {
    slug: 'twittor-follow-graph',
    title: 'Twittor Follow Graph',
    summary:
      'A follow graph for a small social network, stored as an adjacency matrix, that finds shortest paths, every path between two users, and follow loops.',
    highlights: [
      'Floyd-Warshall shortest paths, plus DFS to list every path and every loop',
      'Sorts users by name, followers, or following with custom comparators; saves the graph between runs with Java serialization',
    ],
    tech: ['Java', 'Directed Graphs', 'JUnit 5'],
    category: 'coursework',
    course: 'CSE 214',
    status: 'complete',
  },
  {
    slug: 'authorship-analyzer',
    title: 'Authorship Text Analyzer',
    summary:
      'A Java authorship-detection tool that compares a folder of texts with cosine similarity on word frequencies.',
    highlights: [
      'Hash-table word counts with stop-word filtering',
      'Matched same-author stories (Doyle 63%, Lovecraft 59%)',
    ],
    tech: ['Java', 'Hash Tables', 'JUnit 5'],
    category: 'coursework',
    course: 'CSE 214',
    status: 'complete',
  },
  {
    slug: 'food-pyramid',
    title: 'Food Web Simulator',
    summary:
      'A food-web simulator on a ternary tree in Java; users walk a cursor through species to add, remove, or move them.',
    highlights: [
      'Ecosystem rules enforced with four custom exceptions',
      'JUnit 5 tests that caught every faulty grader build',
    ],
    tech: ['Java', 'Ternary Trees', 'JUnit 5'],
    category: 'coursework',
    course: 'CSE 214',
    status: 'complete',
  },
  {
    slug: 'block-tracer',
    title: 'Block Tracer',
    summary:
      'Parses C source files with a stack of nested blocks to track variable declarations and initial values.',
    highlights: [
      'Variable shadowing and scoped lookup',
      'Custom print directives and JUnit 5 edge-case tests',
    ],
    tech: ['Java', 'Stack ADT', 'JUnit 5'],
    category: 'coursework',
    course: 'CSE 214',
    status: 'complete',
  },
  {
    slug: 'playfair-cipher',
    title: 'Playfair Cipher Engine',
    summary:
      'A command-line tool that encrypts and decrypts text with the Playfair cipher, processing messages as queues of letter pairs.',
    highlights: [
      'Builds a 5x5 key table from any key phrase',
      'Custom queue class and JUnit 5 tests for encryption and decryption',
    ],
    tech: ['Java', 'Queue ADT', 'JUnit 5'],
    category: 'coursework',
    course: 'CSE 214',
    status: 'complete',
  },
  {
    slug: 'music-playlist',
    title: 'Music Playlist',
    summary:
      'A playlist backed by a doubly linked list, with insertion, removal and traversal in both directions.',
    highlights: ['Previous/next, shuffle and WAV playback', 'Careful pointer updates and edge cases'],
    tech: ['Java', 'Doubly Linked Lists'],
    category: 'coursework',
    course: 'CSE 214',
    status: 'complete',
  },
  {
    slug: 'wordle',
    title: 'Wordle Game',
    summary:
      'A complete Wordle-style desktop game with custom graphics, keyboard input and game-state logic.',
    highlights: [
      'Two-pass duplicate-letter evaluation',
      'Tile and keyboard feedback, win/loss tracking',
    ],
    tech: ['Java', 'Swing'],
    category: 'coursework',
    context: 'AP Computer Science A Final Project',
    status: 'complete',
  },
];
