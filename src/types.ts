export type ReviewableContent<T> =
  | { status: "pending-approval" }
  | { status: "approved"; value: T };

export interface LearningStage {
  id: string;
  name: string;
  ageRange?: string;
  description: string;
}

export interface AdmissionRequirements {
  informationToProvide: string[];
  registrationLevels: string[];
  documents: string[];
  submissionGuidance: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  content?: string[];
  author?: string;
  readTime?: string;
  image?: string;
}

export interface GalleryItem {
  src: string;
  title: string;
  category: string;
  description: string;
}

export interface SchoolConfig {
  id: string;
  name: string;
  location: string;
  district: string;
  logoUrl: string;
  heroImageUrl: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  contact: {
    email: ReviewableContent<string>;
    phone: ReviewableContent<string[]>;
    address: ReviewableContent<string>;
  };
  content: {
    introduction: ReviewableContent<string>;
    nursery: ReviewableContent<LearningStage[]>;
    primary: ReviewableContent<LearningStage[]>;
    admissions: ReviewableContent<AdmissionRequirements>;
  };
  galleryItems: GalleryItem[];
  news: NewsItem[];
}
