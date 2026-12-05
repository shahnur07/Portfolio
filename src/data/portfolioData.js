import profileImage from '../assets/myimage.JPG';
import logoImage from '../assets/favicon.png';

export const profileData = {
  brandName: 'Shahnur',
  fullName: 'Shahnur Islam',
  firstName: 'Shahnur',
  role: 'Front-end Developer',
  availability: 'Open to opportunities & collaborations',
  tagline:
    'A dedicated web developer with a passion to empower your business in the digital world. I create intuitive, responsive interfaces that connect users.',
  subTagline:
    'Feel free to reach out to me if you would like to discuss new opportunities, freelance work, or collaborative projects.',
  location: 'Dhaka, Bangladesh',
  email: 'shahnurislam07@gmail.com',
  phone: '+880 151 874 5237',
  githubHandle: 'shahnur07',
  githubUrl: 'https://github.com/shahnur07',
  logoImage,
  profileImage,
  highlights: [
    { label: 'Focus', value: 'Responsive UI & React' },
    { label: 'Core Stack', value: 'JS · React · CSS3' },
    { label: 'Based In', value: 'Dhaka, Bangladesh' },
  ],
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

export const socialLinks = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/shahnur-islam-143b2b344/',
    accent: '#0a66c2',
  },
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com/shahnur07',
    accent: '#f3f4f6',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/shahnur_islam_07/',
    accent: '#e1306c',
  },
  {
    id: 'discord',
    name: 'Discord',
    url: 'https://discordapp.com/users/702605580107251754',
    accent: '#5865F2',
  },
];

export const aboutData = {
  eyebrow: '01 / ABOUT ME',
  title: 'Crafting clean, responsive web experiences',
  description:
    'I am a passionate front-end developer with a strong foundation in web development and software engineering. I specialize in creating responsive, accessible, and user-friendly websites that deliver an optimal viewing experience across all devices. My goal is to deliver high-quality solutions that meet client needs and exceed expectations.',
  pillars: [
    {
      title: 'Responsive Design',
      detail: 'Fluid layouts tuned for desktop, tablet, and mobile screens.',
    },
    {
      title: 'Interactive UI',
      detail: 'Thoughtful motion, clear feedback, and intuitive user flows.',
    },
    {
      title: 'Multi-Language Foundation',
      detail: 'Grounded in web technologies plus C++, Java, C#, Python, and SQL.',
    },
  ],
};

export const skillCategories = [
  { id: 'all', label: 'All Skills' },
  { id: 'frontend', label: 'Frontend & Frameworks' },
  { id: 'languages', label: 'Languages & Database' },
];

export const skillsData = [
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    level: 'Semantic & Accessible',
    color: '#e34f26',
    description: 'Proficient in creating structured, accessible, and semantic web pages.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    level: 'Modern Layouts',
    color: '#2965f1',
    description: 'Experienced in designing responsive and visually appealing layouts.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    level: 'Interactive Logic',
    color: '#f7df1e',
    description: 'Skilled in adding interactivity and dynamic content to web pages.',
  },
  {
    id: 'frameworks',
    name: 'Frameworks',
    category: 'frontend',
    level: 'React · Angular · Vue',
    color: '#61dafb',
    description: 'Familiar with popular frameworks such as React, Angular, and Vue.js.',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'languages',
    level: 'OOP & DSA',
    color: '#00599c',
    description: 'Knowledgeable in object-oriented programming and data structures.',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'languages',
    level: 'Application Dev',
    color: '#ed8b00',
    description: 'Experienced in building robust applications using Java.',
  },
  {
    id: 'csharp',
    name: 'C#',
    category: 'languages',
    level: 'Unity Engine',
    color: '#b700ff',
    description: 'Proficient in developing games in the Unity engine.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    level: 'Scripting & Games',
    color: '#3776ab',
    description: 'Skilled in scripting, Pygame projects, and automation tasks using Python.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'languages',
    level: 'Relational Data',
    color: '#4479a1',
    description: 'Experienced in database management and querying using MySQL.',
  },
];

export const projectsData = [
  {
    id: 'game-vault',
    title: 'Game Vault',
    category: 'Web Application',
    featured: true,
    description:
      'A responsive game discovery and vault website built with React, featuring clean game cards and intuitive browsing.',
    techStack: ['React', 'JavaScript', 'Responsive CSS'],
    repoUrl: 'https://github.com/shahnur07/game-vault',
  },
  {
    id: 'edulearn-site',
    title: 'Edulearn Site',
    category: 'Frontend Platform',
    featured: true,
    description:
      'An online course platform interface created with pure HTML, CSS, and JavaScript, focused on clean course presentation.',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    repoUrl: 'https://github.com/shahnur07/Edulearn-website/tree/main',
  },
  {
    id: 'pacman-game',
    title: 'Game Development — Pacman',
    category: 'Desktop Game',
    featured: true,
    description:
      'Created a classic Pacman arcade game as a collaborative team project using the Pygame library in Python.',
    techStack: ['Python', 'Pygame', 'Team Project'],
    repoUrl: 'https://github.com/shahnur07/pacman_game/tree/main',
  },
];
