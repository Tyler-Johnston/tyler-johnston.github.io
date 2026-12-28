export interface Role {
  id: string;
  title: string;
  organization: string;
  period: string;
  location: string;
  description: string[];
  highlights: string[];
  techStack: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  { title: 'Programming', items: ['C#', 'TypeScript', 'JavaScript', 'Python', 'Java', 'C++'] },
  { title: 'Frameworks', items: ['.NET', 'React.js', 'Angular', 'REST APIs', 'Shopify (Liquid)'] },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'Supabase', 'Firebase', 'Git', 'CI/CD', 'Agile/Scrum', 'QA'],
  },
  { title: 'Data & BI', items: ['Oracle SQL', 'PostgreSQL', 'Power BI', 'Microsoft Fabric', 'Pandas'] },
  { title: 'Certifications', items: ['AWS Certified Cloud Practitioner (Nov 2026)'] },
  { title: 'Languages', items: ['English (Native)', 'Portuguese (B1, certified by LanguageCraft)'] },
];

export const roles: Role[] = [
  {
    id: 'wpp',
    title: 'Associate Back-End Engineer',
    organization: 'WPP Enterprise Solutions',
    period: 'Sep 2026 - Present',
    location: 'Porto, Portugal',
    description: [
      'Back-end engineering for an e-commerce client, working mostly with Shopify.',
    ],
    highlights: [
      'Audited 2,100+ custom code entries in a multi-market Shopify theme using AI coding tools, scoring each for risk and finding that more than half had exact copies elsewhere in the theme',
      'Completed AWS training during onboarding and earned the AWS Certified Cloud Practitioner certification',
    ],
    techStack: ['Shopify', 'Liquid', 'JavaScript', 'TypeScript', 'AWS'],
  },
  {
    id: 'footprints',
    title: 'Full Stack Developer',
    organization: 'Footprints, Inc.',
    period: 'Mar 2024 - Aug 2025',
    location: 'Logan, UT',
    description: [
      'Built and maintained production workflow applications for aerospace and steel-manufacturing engineering teams.',
    ],
    highlights: [
      'Helped modernize engineering software for a long-standing aerospace client, replacing a legacy 4D system of many separate parts with a single C#/.NET back end and a JavaScript front end',
      'Completed 240+ full-stack tasks across Agile sprints, turning stakeholder requirements into working features',
      'Served as a dedicated QA owner for releases, testing changes across the stack and tracing defects to their root cause',
      'Optimized SQL queries, service-layer logic, and data retrieval across production systems',
    ],
    techStack: ['C#', '.NET', 'REST APIs', 'JavaScript', 'Ext JS', 'jQuery', 'Oracle SQL', '4D', 'Visual Basic'],
  },
  {
    id: 'cv-research',
    title: 'Computer Vision Research Assistant',
    organization: 'Utah State University',
    period: 'Jan 2024 - May 2024',
    location: 'Logan, UT',
    description: [
      'Built computer vision pipelines to detect curb ramps, pedestrian signage, and traffic lights in Google Street View imagery, to help assess street accessibility under the Americans with Disabilities Act (ADA).',
    ],
    highlights: [
      'Automated image retrieval and GPS metadata extraction',
      'Built geospatial datasets and accessibility heatmaps for cities including Salt Lake City and Logan, Utah',
    ],
    techStack: ['Python', 'YOLOv8', 'Roboflow', 'OpenCV'],
  },
  {
    id: 'cpp-ta',
    title: 'Modern C++ Teaching Assistant',
    organization: 'Utah State University',
    period: 'Aug 2023 - Dec 2023',
    location: 'Logan, UT',
    description: [
      'Supported students in an upper-division modern C++ course and prototyped new homework assignments for future semesters.',
    ],
    highlights: [
      'Built several assignment prototypes, including a templated vector class that stores its elements in a linked list of fixed-size buckets and splits each bucket as it fills',
      'Wrote custom bidirectional iterators for the vector and tested its insert, remove, and bucket-splitting logic with GoogleTest',
      'Graded assignments and held weekly office hours, helping students debug templates, iterators, and STL containers',
    ],
    techStack: ['C++20', 'STL', 'CMake', 'GoogleTest'],
  },
  {
    id: 'sdl',
    title: 'Web Developer',
    organization: 'Space Dynamics Laboratory',
    period: 'Mar 2023 - Jun 2023',
    location: 'Remote',
    description: [
      'Developed a full-stack visual workflow editor that replaced manual XML editing, letting users build pipelines by dragging, dropping, and connecting nodes.',
    ],
    highlights: [
      'Built the drag-and-drop canvas with React Flow, giving each node its own editable parameters',
      'Added JSON and XML import and export, so finished workflows no longer had to be written by hand',
      'Worked across the React front end and the .NET microservices behind it, running in Docker',
    ],
    techStack: ['React', 'React Flow', 'C#', '.NET', 'Docker'],
  },
];
