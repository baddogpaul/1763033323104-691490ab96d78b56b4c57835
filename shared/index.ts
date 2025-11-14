// Shared types and utilities for the School CMS monorepo

export interface School {
  id: string;
  name: string;
  domain: string;
  createdAt: Date;
}

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'teacher' | 'student';
  schoolId: string;
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
  schoolId: string;
  published: boolean;
}

// Utility functions
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-');
};
