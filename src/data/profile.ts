// Everything on the site that comes from the resume lives here.
// Edit this file to update the home page; no layout changes needed.

export const profile = {
  name: 'Yusuf Sarigul',
  headline: 'Artificial Intelligence & Machine Learning',
  focus: ['Application Development', 'Workflow Engineering', 'API Integration'],
  education: 'Mississippi State University graduate / Bachelor of Science in Computer Engineering / May 2025',
  location: 'Clinton, MS',
  email: 'yusufsarigul@icloud.com',
  github: 'https://github.com/BirdMafia',
  linkedin: 'https://www.linkedin.com/in/yusuf-sarigul/',
  summary:
    'Computer engineer on the Artificial Intelligence team at Entergy, building Python and Django tools for cybersecurity and engineering workflows. On my own time I build cross-platform software that solves everyday problems: a PC health and driver updater, a secure home sensor hub, a storm risk lookup and a profit tracker for sneaker resellers.',
};

export type Job = {
  company: string;
  role: string;
  team?: string;
  location?: string;
  dates: string;
  bullets: string[];
};

export const experience: Job[] = [
  {
    company: 'Entergy',
    role: 'Application & Workflow Development',
    team: 'Artificial Intelligence Team',
    dates: 'September 2025 – Present',
    bullets: [
      'Developed internal Python/Django applications for cybersecurity workflows, using artificial-intelligence-assisted development to deliver tools and interfaces for technical users.',
      'Supported component lookup backend integration under supervision, identifying equipment-database API endpoints and credentials to streamline access to component records and drawings.',
      'Developing a component connection mapper using equipment discovery and wiring-application endpoints to identify wires and their component connections.',
    ],
  },
  {
    company: 'Mississippi State University',
    role: 'Project Manager, DriveNav Senior Design',
    location: 'Starkville, MS',
    dates: 'August 2024 – May 2025',
    bullets: [
      'Coordinated capstone development of an assistive driving system for deaf and hard-of-hearing drivers.',
      'Integrated emergency-light recognition and siren detection with a touchscreen display, Bluetooth sensor inputs and haptic alerts.',
    ],
  },
  {
    company: 'National Cyber Group',
    role: 'Cybersecurity Intern',
    location: 'Sterling, VA',
    dates: 'May 2024 – August 2024',
    bullets: [
      'Performed vulnerability assessments, network scanning and penetration testing.',
      'Used Nmap, Wireshark, Nessus and Kali Linux to identify and mitigate risks.',
    ],
  },
  {
    company: 'MFJ Enterprises',
    role: 'Electronic Technician',
    location: 'Starkville, MS',
    dates: 'January 2023 – April 2023',
    bullets: [
      'Quality control, through-hole soldering, programming and bench testing for meters, radios and circuit boards.',
    ],
  },
  {
    company: 'Hinds Community College',
    role: 'Help Desk Technician',
    location: 'Raymond, MS',
    dates: 'January 2020 – May 2022',
    bullets: [
      'Supported desktops, laptops and printers, handled upgrades and software installs, and documented fixes in the ticket system.',
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'Rust', 'JavaScript', 'HTML / CSS', 'SQL', 'PowerShell', 'Bash', 'C / C++', 'Java', 'Verilog / SystemVerilog', 'MATLAB'] },
  { group: 'Application development', items: ['Django', 'FastAPI', 'htmx', 'Astro', 'Tauri', 'Progressive web apps', 'REST API integration', 'SQLite / PostgreSQL'] },
  { group: 'AI & data', items: ['scikit-learn', 'pandas / NumPy', 'TensorFlow Lite', 'YOLOv5', 'YAMNet', 'OpenCV', 'Model evaluation', 'AI-assisted development'] },
  { group: 'Automation & DevOps', items: ['GitHub Actions', 'Docker / Compose', 'n8n', 'Linux (Ubuntu)', 'VirtualBox', 'Cross-platform CI'] },
  { group: 'Security', items: ['HMAC request signing', 'Replay protection', 'Threat modeling', 'Nmap', 'Wireshark', 'Nessus', 'Kali Linux'] },
  { group: 'Hardware', items: ['Raspberry Pi', 'ESP32', 'Arduino', 'FPGA (Basys3)', 'GPIO / I2C / UART / SPI', 'Soldering & bench testing'] },
];
