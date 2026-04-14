export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  troubleshooting: string;
  techStack: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}
