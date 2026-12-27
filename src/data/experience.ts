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
  { title: 'Languages', items: ['English (Native)', 'Portuguese (B1)'] },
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
    techStack: ['Shopify', 'Liquid', 'JavaScript'],
  },
  {
    id: 'footprints',
    title: 'Full Stack Developer',
    organization: 'Footprints, Inc.',
    period: 'Mar 2024 - Aug 2025',
    location: 'Logan, UT',
    description: [
      'Built and maintained production workflow applications for aerospace and steel-manufacturing engineering teams using C#/.NET, REST APIs, Oracle SQL, JavaScript (Ext JS, jQuery), 4D, and Visual Basic.',
    ],
    highlights: [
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
      'Built computer vision pipelines using YOLOv8 and Roboflow to detect curb ramps, pedestrian signage, and traffic lights in Google Street View imagery for ADA compliance analysis.',
    ],
    highlights: [
      'Automated image retrieval and GPS metadata extraction',
      'Built geospatial datasets and accessibility heatmaps for cities including Salt Lake City and Logan, Utah',
    ],
    techStack: ['Python', 'YOLOv8', 'Roboflow', 'OpenCV', 'Google Street View'],
  },
  {
    id: 'cpp-ta',
    title: 'Modern C++ Teaching Assistant',
    organization: 'Utah State University',
    period: 'Aug 2023 - Dec 2023',
    location: 'Logan, UT',
    description: [
      'Built homework prototypes for an upper-division C++ course, including a custom std::vector with templates, iterators, and manual memory management.',
    ],
    highlights: [
      'Held weekly office hours, helping students debug templates, iterators, and STL containers',
      'Graded student assignments',
    ],
    techStack: ['C++20', 'Templates', 'Iterators', 'STL', 'Manual Memory Management'],
  },
  {
    id: 'sdl',
    title: 'Web Developer',
    organization: 'Space Dynamics Laboratory',
    period: 'Mar 2023 - Jun 2023',
    location: 'Remote',
    description: [
      'Developed a full-stack workflow design tool using React, React Flow, C#/.NET, and Docker microservices.',
    ],
    highlights: [
      'Replaced manual XML editing with a drag-and-drop interface',
      'Added JSON and XML import and export for workflow configurations',
    ],
    techStack: ['React', 'React Flow', 'C#', '.NET', 'Docker', 'JSON', 'XML'],
  },
];
