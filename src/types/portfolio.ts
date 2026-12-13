export type Direction = 'ai-automation' | 'qa' | 'python-backend';

export type Link = Readonly<{ label: string; href: string }>;

export type ImageAsset = Readonly<{ src: string; alt: string }>;

export type Project = Readonly<{
  slug: string;
  title: string;
  summary: string;
  status: string;
  problem: string;
  solution: string;
  flow: readonly string[];
  directions: readonly Direction[];
  stack: readonly string[];
  features: readonly string[];
  architecture: string;
  contribution?: Readonly<{ description: string; source?: Link }>;
  testing: readonly string[];
  limitations: readonly string[];
  repository: Link;
  release?: Link;
  sources: readonly Link[];
  screenshots: readonly ImageAsset[];
  galleryNote?: string;
  slides: readonly ImageAsset[];
}>;

export type Resume = Readonly<{
  direction: Direction;
  filename: string;
}>;
