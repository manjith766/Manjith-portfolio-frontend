import { ArchitectureEdge, ArchitectureNode, StatItem } from '../types';

/**
 * Everything in this file is sourced from https://github.com/manjith766
 * (profile README) as of the time this project was generated. Update
 * freely — this is the only file most content edits should touch.
 */

export const profile = {
  name: 'Manjith Nagineni',
  role: 'Java Full Stack Developer',
  taglines: [
    'Java Full Stack Developer',
    'Backend Architecture Specialist',
    'Security-First Engineer',
    'AI Integration Enthusiast',
  ],
  location: 'Hyderabad, India',
  summary:
    'Java Full Stack Developer with 3+ years of hands-on experience building backend systems, secure REST APIs, and event-driven microservices. Comfortable owning a feature end-to-end — from database schema through API design to deployment — with a strong, consistent focus on clean, layered architecture and security.',
  objective:
    'Looking for a full-time backend or full-stack role (3+ YOE) where I can own production systems end-to-end, or backend architecture consulting work for teams that need REST APIs and microservices built right the first time.',
  email: 'manjith9989@gmail.com',
  whatsapp: 'https://wa.me/919398303933',
  github: 'https://github.com/manjith766',
  linkedin: 'https://www.linkedin.com/in/manjith-nagineni',
  leetcode: 'https://leetcode.com/u/manjith766/',
  resumeUrl: '#', // TODO: replace with a hosted PDF link
  strengths: [
    'Ownership from schema design to deployment',
    'Security-first mindset on every endpoint (JWT, RBAC, AES)',
    'SOLID principles & clean architecture in real production code',
    'Comfortable across the stack — DB, API, and UI layers',
  ],
};

// Skills, projects, and experience/timeline now come live from the backend
// (see src/lib/api.ts) — this file only holds the static bio content and
// pieces with no backend model yet (stats, architecture diagram).
export const stats: StatItem[] = [
  { id: 's1', label: 'Years of experience', value: 3, suffix: '+' },
  { id: 's2', label: 'Production REST APIs shipped', value: 20, suffix: '+' },
  { id: 's3', label: 'Platforms built end-to-end', value: 2 },
  { id: 's4', label: 'Independent services designed', value: 7, suffix: '+' },
];

// Request flow through a typical layered/microservices request in Manjith's projects.
export const architectureNodes: ArchitectureNode[] = [
  { id: 'client', label: 'Client', sublabel: 'Web / Mobile', x: 50, y: 6 },
  { id: 'gateway', label: 'API Gateway', sublabel: 'Spring Cloud Gateway', x: 50, y: 22 },
  { id: 'auth', label: 'Auth Service', sublabel: 'JWT \u00b7 RBAC', x: 18, y: 40 },
  { id: 'discovery', label: 'Eureka', sublabel: 'Service Discovery', x: 82, y: 40 },
  { id: 'order', label: 'Order Service', sublabel: 'Cart \u2192 Order', x: 30, y: 58 },
  { id: 'product', label: 'Product Service', sublabel: 'Inventory', x: 70, y: 58 },
  { id: 'kafka', label: 'Kafka', sublabel: 'Event Bus', x: 50, y: 74 },
  { id: 'notification', label: 'Notification', sublabel: 'Email \u00b7 SMS \u00b7 Push', x: 18, y: 90 },
  { id: 'db', label: 'MySQL / PostgreSQL', sublabel: 'Per-service DB', x: 82, y: 90 },
];

export const architectureEdges: ArchitectureEdge[] = [
  { from: 'client', to: 'gateway' },
  { from: 'gateway', to: 'auth' },
  { from: 'gateway', to: 'discovery' },
  { from: 'auth', to: 'order' },
  { from: 'discovery', to: 'product' },
  { from: 'order', to: 'kafka' },
  { from: 'product', to: 'kafka' },
  { from: 'kafka', to: 'notification' },
  { from: 'kafka', to: 'db' },
];
