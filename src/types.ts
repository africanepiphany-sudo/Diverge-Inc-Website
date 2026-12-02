export type RouteId =
  | 'home'
  | 'about'
  | 'products'
  | 'neon'
  | 'photolens'
  | 'perspectives'
  | 'contact';

export type ProductStatusFilter = 'all' | 'available' | 'in-development' | 'future';

export type PerspectiveCategory = 'all' | 'philosophy' | 'products' | 'exploration';

export type InquiryTopic =
  | 'product-support'
  | 'photolens-updates'
  | 'collaboration'
  | 'technical'
  | 'stakeholder';

export interface ProductItem {
  id: 'neon' | 'photolens';
  route: 'neon' | 'photolens';
  index: string;
  name: string;
  tagline: string;
  domain: string;
  platform: string;
  distributionChannel: string;
  status: 'available' | 'in-development';
  statusLabel: string;
  summary: string;
  overview: string[];
  focusPoints: string[];
  previewImage?: string;
  previewAlt?: string;
  externalUrl?: string;
  externalCtaLabel?: string;
}

export interface CorePrinciple {
  number: string;
  title: string;
  summary: string;
}

export interface ExplorationArea {
  id: string;
  number: string;
  title: string;
  description: string;
  contextNote: string;
}

export interface AudienceGroup {
  title: string;
  description: string;
  actionLabel: string;
  targetRoute: RouteId;
  inquiryTopic?: InquiryTopic;
}

export interface PerspectiveArticle {
  id: string;
  code: string;
  title: string;
  category: Exclude<PerspectiveCategory, 'all'>;
  categoryLabel: string;
  readTime: string;
  summary: string;
  paragraphs: string[];
  takeaways: string[];
}
