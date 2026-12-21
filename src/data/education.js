// Schools, newest first. Add a course each semester:
//   { code: 'CSE 214', name: 'Data Structures', term: 'Fall 2026' }
// Use the official course name. code, term, notes and gpa are optional.
// Courses listed in currently.js `taking` are looked up here by code.

export const education = [
  {
    id: 'stony-brook',
    school: 'Stony Brook University',
    detail: 'Honors College · B.S. Computer Science',
    location: 'Stony Brook, NY',
    start: '2026',
    end: '2029-05',
    expected: true,
    courses: [
      { code: 'CSE 113', name: 'Foundations of Computer Science I', term: 'Fall 2026' },
      { code: 'CSE 214', name: 'Data Structures', term: 'Fall 2026' },
      { code: 'AMS 210', name: 'Applied Linear Algebra', term: 'Fall 2026' },
      { code: 'HON 105', name: 'Exploration of Human Knowledge', term: 'Fall 2026' },
      { code: 'CSE 220', name: 'Systems Fundamentals I', term: 'Spring 2027' },
      { code: 'CSE 213', name: 'Foundations of Computer Science II', term: 'Spring 2027' },
      { code: 'AMS 310', name: 'Survey of Probability and Statistics', term: 'Spring 2027' },
      { code: 'WRT 102', name: 'Intermediate Writing Workshop', term: 'Spring 2027' },
      { code: 'HON 200', name: 'Multiple Disciplinary Approaches', term: 'Spring 2027' },
    ],
  },
  {
    id: 'ward-melville',
    school: 'Ward Melville High School',
    location: 'East Setauket, NY',
    end: '2026',
    gpa: '4.0',
  },
];
