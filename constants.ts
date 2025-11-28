import { Project, SocialLink, GalleryItem, Skill, PageType } from './types';
import { 
  Github, Linkedin, Twitter, Mail, 
  Code, Cpu, Globe, Zap, Layout, Server, Database, Cloud, Smartphone, Shield, PenTool, Terminal, 
  Box, Layers, FileJson, Command, Hexagon, Hash, FileCode, Monitor
} from 'lucide-react';

export const NAV_LINKS: { name: string; id: PageType }[] = [
  { name: 'Home', id: 'home' },
  { name: 'Projects', id: 'projects' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Contact', id: 'contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Nexus Financial',
    category: 'FinTech Platform',
    description: 'A high-frequency trading dashboard featuring sub-millisecond data updates, WebGL charting, and institutional-grade security protocols.',
    tags: ['React', 'WebGL', 'WebSockets', 'Rust'],
    imageUrl: 'https://picsum.photos/id/103/1200/800',
    link: '#',
    github: '#',
    year: '2024'
  },
  {
    id: 2,
    title: 'Aether AI',
    category: 'Generative Suite',
    description: 'An expansive creative suite powered by custom diffusion models. Allows users to generate assets, edit video, and synthesize audio in real-time.',
    tags: ['Next.js', 'Python', 'TensorFlow', 'WebGL'],
    imageUrl: 'https://picsum.photos/id/201/1200/800',
    link: '#',
    github: '#',
    year: '2023'
  },
  {
    id: 3,
    title: 'Orbit Mobile',
    category: 'Cross-Platform App',
    description: 'A revolutionary social networking app focused on local communities. Features augmented reality filters and localized mesh networking.',
    tags: ['React Native', 'ARKit', 'Node.js'],
    imageUrl: 'https://picsum.photos/id/16/1200/800',
    link: '#',
    year: '2023'
  },
  {
    id: 4,
    title: 'Lumina Space',
    category: 'Immersive Web',
    description: 'Award-winning promotional site for a space tourism startup. Fully 3D environment with physics-based interactions.',
    tags: ['Three.js', 'GSAP', 'React Three Fiber'],
    imageUrl: 'https://picsum.photos/id/111/1200/800',
    link: '#',
    github: '#',
    year: '2022'
  },
];

export const SKILLS: Skill[] = [
  { name: 'React', level: 98, category: 'Frontend', icon: 'Code' },
  { name: 'TypeScript', level: 95, category: 'Frontend', icon: 'FileCode' },
  { name: 'Next.js', level: 95, category: 'Frontend', icon: 'Layers' },
  { name: 'WebGL', level: 85, category: 'Frontend', icon: 'Box' },
  { name: 'Node.js', level: 88, category: 'Backend', icon: 'Server' },
  { name: 'TailwindCSS', level: 98, category: 'Frontend', icon: 'Layout' },
  { name: 'Rust', level: 60, category: 'Backend', icon: 'Hash' },
  { name: 'PostgreSQL', level: 80, category: 'Backend', icon: 'Database' },
  { name: 'Figma', level: 95, category: 'Design', icon: 'PenTool' },
  { name: 'System Design', level: 92, category: 'Design', icon: 'Hexagon' },
  { name: 'Docker', level: 75, category: 'Tools', icon: 'Cloud' },
  { name: 'CI/CD', level: 85, category: 'Tools', icon: 'Terminal' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 1, url: 'https://picsum.photos/id/1/1600/1000', title: 'Workstation', description: 'Command Center', location: 'Home Office' },
  { id: 2, url: 'https://picsum.photos/id/2/1600/1000', title: 'Code Logic', description: 'Algorithms', location: 'Server Room' },
  { id: 3, url: 'https://picsum.photos/id/3/1600/1000', title: 'Design System', description: 'Grid Layouts', location: 'Figma' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com', icon: Github },
  { platform: 'LinkedIn', url: 'https://linkedin.com', icon: Linkedin },
  { platform: 'Twitter', url: 'https://twitter.com', icon: Twitter },
  { platform: 'Mail', url: 'mailto:sofian@example.com', icon: Mail },
];