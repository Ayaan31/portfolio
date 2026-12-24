export const profile = {
  name: 'Ayaan Ahmad',
  location: 'United States',
  email: 'ahmadayaan133@gmail.com',
  github: 'https://github.com/Ayaan31',
  linkedIn: 'https://www.linkedin.com/in/ayaanahmad133',
  resume: import.meta.env.BASE_URL + 'Ayaan-Ahmad-Resume.pdf',
}

export const sections = ['About', 'Projects', 'Experience', 'Education', 'Skills', 'Contact'] as const

export const projects = [
  {
    id: 'flight',
    title: 'ADS-B Anomaly Detection',
    category: 'Machine learning',
    summary: 'Finding unusual flight paths in aircraft surveillance data without labeled examples.',
    tools: ['Python', 'scikit-learn', 'OpenSky'],
    details: [
      'For my master’s project at RPI, I built a pipeline that turns individual ADS-B observations from the OpenSky Network into a picture of each flight.',
      'I engineered 19 flight-level features from over 627,000 observations. I used K-Means, DBSCAN, and Isolation Forest to flag trajectories that differed from typical flight patterns.',
    ],
    link: profile.github + '/ADS-B_Anomaly_Detector',
    action: 'View repository',
  },
  {
    id: 'keys',
    title: 'Screencast Mode',
    category: 'Open source',
    summary: 'A PowerToys overlay that shows keystrokes during live demos and screen recordings.',
    tools: ['C#', 'C++', 'WinUI 3'],
    details: [
      'Keyboard shortcuts are often invisible in a screen recording. I built Screencast Mode for PowerToys to show those inputs directly on the desktop.',
      'I used Win32 APIs to handle keyboard events and a real-time overlay to show viewers which keys the presenter pressed. The original pull request documents the implementation.',
    ],
    link: 'https://github.com/microsoft/PowerToys/pull/44249',
    action: 'View pull request',
  },
  {
    id: 'chip',
    title: 'ArduinoOS',
    status: 'Work in progress',
    category: 'Embedded systems',
    summary: 'A Unix-inspired operating system experiment on an 8-bit Arduino Mega 2560.',
    tools: ['C/C++', 'AVR', 'Arduino CLI'],
    details: [
      'I started ArduinoOS to learn how an operating system boots and communicates on a small microcontroller. The Mega 2560 has just 8 KB of SRAM.',
      'The early firmware boots and sends output over a serial connection. I use the AVR toolchain and Arduino CLI to compile and upload it to the board.',
    ],
    link: profile.github + '/MyArduinoOS',
    action: 'View repository',
  },
] as const

export type Project = typeof projects[number]

export interface Role {
  company: string
  title: string
  dates: string
  location?: string
  description: string
  contributions?: string
}

export const openSourceRoles: Role[] = [
  {
    company: 'Microsoft PowerToys',
    title: 'Open-Source Software Engineering Contributor',
    dates: 'Sep - Dec 2025',
    description: 'I built Screencast Mode in C# and C++ to help viewers follow keyboard shortcuts during presentations. I used Win32 to capture keyboard events and WinUI 3 to display them in real time.',
    contributions: 'https://github.com/microsoft/PowerToys/pulls?q=is%3Apr+author%3AAyaan31',
  },
]

export const roles: Role[] = [
  {
    company: 'Hypertherm Associates',
    title: 'Software Engineering Intern',
    dates: 'May - Aug 2026',
    location: 'West Lebanon, NH',
    description: 'I built and deployed a C# and WPF desktop app to help diagnose CNC machine faults and troubleshoot motion control. I also refactored C/C++ control logic and brought automated test coverage above 85%.',
  },
  {
    company: 'Aireon LLC',
    title: 'Software Engineering Intern · Backend Architecture',
    dates: 'May - Aug 2025',
    location: 'McLean, VA',
    description: 'I built a distributed service with .NET and Microsoft Orleans to remove duplicate messages. It cut processing latency by over 95%, to under a millisecond. I also automated memory leak testing for C++ algorithms in Docker.',
  },
  {
    company: 'Aireon LLC',
    title: 'Requirements Engineer Intern',
    dates: 'May - Aug 2024',
    location: 'McLean, VA',
    description: 'I developed features for an internal satellite monitoring platform using Next.js and Tailwind CSS, and wrote aircraft tracking API documentation for customers including Boeing and ForeFlight.',
  },
]

export const skills = [
  { name: 'Languages', tools: ['C/C++', 'C#', 'Python', 'Go', 'Java', 'JavaScript', 'TypeScript', 'SQL'] },
  { name: 'Applications', tools: ['.NET', 'WPF', 'WinUI 3', 'Node.js', 'React', 'Next.js', 'NUnit', 'REST APIs'] },
  { name: 'Machine learning', tools: ['PyTorch', 'scikit-learn', 'K-Means', 'DBSCAN', 'Isolation Forest'] },
  { name: 'Systems & cloud', tools: ['Distributed systems', 'Microservices', 'Linux', 'Docker', 'Kubernetes', 'Terraform', 'AWS', 'Azure', 'CI/CD', 'Git'] },
]
