/**
 * TypeScript mirrors of com.manjith.portfolio.dto.* on the backend.
 * Field names match the JSON Jackson produces (camelCase, same as Java).
 * Dates come over the wire as ISO-8601 strings.
 */

export interface CategorySummaryResponseDTO {
  id: number;
  name: string;
  slug: string;
}

export interface SkillSummaryResponseDTO {
  id: number;
  name: string;
  iconUrl: string | null;
}

export interface SkillResponseDTO {
  id: number;
  name: string;
  category: CategorySummaryResponseDTO;
  proficiencyPct: number | null;
  yearsExperience: string | null;
  iconUrl: string | null;
  displayOrder: number;
  projectTitles: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProjectImageResponseDTO {
  id: number;
  imageUrl: string;
  altText: string | null;
  displayOrder: number;
}

export interface ProjectSummaryResponseDTO {
  id: number;
  title: string;
  slug: string;
  shortDescription: string | null;
  coverImageUrl: string | null;
  categoryName: string | null;
  isFeatured: boolean;
  viewCount: number;
  skillNames: string[];
}

export interface ProjectResponseDTO {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  shortDescription: string | null;
  category: CategorySummaryResponseDTO | null;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  coverImageUrl: string | null;
  isFeatured: boolean;
  displayOrder: number;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
  images: ProjectImageResponseDTO[];
  features: string[];
  skills: SkillSummaryResponseDTO[];
}

export interface ExperienceResponseDTO {
  id: number;
  companyName: string;
  role: string;
  location: string | null;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string | null;
  displayOrder: number;
  responsibilities: string[];
  achievements: string[];
  skills: SkillSummaryResponseDTO[];
  createdAt: string;
  updatedAt: string;
}

export interface EducationResponseDTO {
  id: number;
  degree: string;
  institution: string;
  location: string | null;
  startDate: string;
  endDate: string | null;
  cgpa: string | null;
  description: string | null;
  displayOrder: number;
  achievements: string[];
}

export interface CertificationResponseDTO {
  id: number;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl: string | null;
  imageUrl: string | null;
  displayOrder: number;
}

export interface SocialLinkResponseDTO {
  id: number;
  platform: string;
  url: string;
  icon: string | null;
  displayOrder: number;
}

export interface ResumeResponseDTO {
  id: number;
  fileUrl: string;
  fileName: string;
  version: number;
  isActive: boolean;
  uploadedAt: string;
}

export interface SeoResponseDTO {
  id: number;
  pagePath: string;
  metaTitle: string | null;
  metaDescription: string | null;
  ogImageUrl: string | null;
  canonicalUrl: string | null;
  updatedAt: string;
}

export interface MessageRequestDTO {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface MessageResponseDTO {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface PageResponseDTO<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}
