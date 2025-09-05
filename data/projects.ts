import type { Project } from '../types';

export const allProjects: Project[] = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce site with a custom backend, payment gateway integration, and a responsive design.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    imageUrl: 'https://picsum.photos/seed/project1/600/400',
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    title: 'Hybrid Fitness App',
    description: 'A cross-platform mobile app for tracking workouts and nutrition, built with React Native and Firebase.',
    tags: ['React Native', 'Firebase', 'TypeScript'],
    imageUrl: 'https://picsum.photos/seed/project2/600/400',
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    title: 'Data Visualization Dashboard',
    description: 'An interactive dashboard for visualizing complex datasets, featuring real-time updates and custom charts.',
    tags: ['Next.js', 'D3.js', 'Tailwind CSS'],
    imageUrl: 'https://picsum.photos/seed/project3/600/400',
    liveUrl: '#',
    sourceUrl: '#',
  },
    {
    title: 'SaaS Project Management Tool',
    description: 'A collaborative tool for teams to manage tasks, projects, and deadlines with an intuitive interface.',
    tags: ['Django', 'React', 'Redis'],
    imageUrl: 'https://picsum.photos/seed/project4/600/400',
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    title: 'Real-Time Chat Application',
    description: 'A WebSocket-based chat app allowing for instant messaging, user presence, and multiple chat rooms.',
    tags: ['React', 'Node.js', 'Socket.IO'],
    imageUrl: 'https://picsum.photos/seed/project5/600/400',
    sourceUrl: '#',
  },
  {
    title: 'Recipe Finder Mobile App',
    description: 'A Flutter application that helps users discover new recipes based on ingredients they have at home.',
    tags: ['Flutter', 'Firebase'],
    imageUrl: 'https://picsum.photos/seed/project6/600/400',
    liveUrl: '#',
  },
  {
    title: 'Portfolio Website V2',
    description: 'The very website you are looking at, built with React, TypeScript, and Tailwind CSS, focusing on a luxury aesthetic.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    imageUrl: 'https://picsum.photos/seed/project7/600/400',
    sourceUrl: '#',
  },
  {
    title: 'Weather App with Geolocation',
    description: 'A clean and simple weather forecasting app using a third-party API and the browser\'s geolocation.',
    tags: ['React', 'TypeScript'],
    imageUrl: 'https://picsum.photos/seed/project8/600/400',
    liveUrl: '#',
    sourceUrl: '#',
  }
];

export const featuredProjects: Project[] = allProjects.slice(0, 4);

export const projectCategories: string[] = [
    'React',
    'Node.js',
    'React Native',
    'Flutter',
    'Next.js',
    'Django',
    'TypeScript'
];
