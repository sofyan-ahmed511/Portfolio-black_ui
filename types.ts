import React from 'react';

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
  github?: string;
  year: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ComponentType<any>;
}

export interface GalleryItem {
  id: number;
  url: string;
  title: string;
  description: string;
  location: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Frontend' | 'Backend' | 'Design' | 'Tools';
  icon?: string;
}

export type PageType = 'home' | 'about' | 'skills' | 'projects' | 'gallery' | 'contact';