import type {
  CertificationResponseDTO,
  EducationResponseDTO,
  ExperienceResponseDTO,
  MessageRequestDTO,
  MessageResponseDTO,
  PageResponseDTO,
  ProjectResponseDTO,
  ProjectSummaryResponseDTO,
  ResumeResponseDTO,
  SeoResponseDTO,
  SkillResponseDTO,
  SocialLinkResponseDTO,
} from '../types/api';

/**
 * Base URL of the Spring Boot backend (see /backend, com.manjith.portfolio).
 * Set VITE_API_BASE_URL in a .env / .env.local file for local dev
 * (defaults to the backend's default local port, 8080) and to your
 * deployed backend's URL in production (e.g. Render, Railway).
 */
const API_BASE_URL: string = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:8080';

/** Shape of GlobalExceptionHandler's ErrorResponseDTO on the backend. */
interface ApiErrorBody {
  message?: string;
  errorCode?: string;
  status?: number;
}

export class ApiError extends Error {
  status: number;
  errorCode?: string;

  constructor(message: string, status: number, errorCode?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errorCode = errorCode;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
}

async function request<T>(path: string, { method = 'GET', body, signal }: RequestOptions = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    throw new ApiError(
      `Could not reach the API at ${API_BASE_URL}. Is the backend running?`,
      0
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const payload = isJson ? await response.json().catch(() => undefined) : undefined;

  if (!response.ok) {
    const errorBody = payload as ApiErrorBody | undefined;
    throw new ApiError(
      errorBody?.message ?? `Request to ${path} failed with status ${response.status}`,
      response.status,
      errorBody?.errorCode
    );
  }

  return payload as T;
}

function toQueryString(params: Record<string, string | number | boolean | undefined>): string {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') search.set(key, String(value));
  });
  const qs = search.toString();
  return qs ? `?${qs}` : '';
}

export const api = {
  // ---- Projects ----
  getProjects: (params: { categorySlug?: string; featured?: boolean; search?: string; page?: number; size?: number } = {}) =>
    request<PageResponseDTO<ProjectSummaryResponseDTO>>(`/api/projects${toQueryString(params)}`),
  getProject: (slug: string, signal?: AbortSignal) =>
    request<ProjectResponseDTO>(`/api/projects/${encodeURIComponent(slug)}`, { signal }),
  trackProjectView: (slug: string) =>
    request<void>(`/api/projects/${encodeURIComponent(slug)}/view`, { method: 'PATCH' }),

  // ---- Skills ----
  getSkills: (categorySlug?: string) =>
    request<SkillResponseDTO[]>(`/api/skills${toQueryString({ categorySlug })}`),

  // ---- Experience ----
  getExperience: () => request<ExperienceResponseDTO[]>('/api/experience'),

  // ---- Education ----
  getEducation: () => request<EducationResponseDTO[]>('/api/education'),

  // ---- Certifications ----
  getCertifications: () => request<CertificationResponseDTO[]>('/api/certifications'),

  // ---- Social links ----
  getSocialLinks: () => request<SocialLinkResponseDTO[]>('/api/social-links'),

  // ---- Resume ----
  getResume: () => request<ResumeResponseDTO>('/api/resume'),

  // ---- Site settings ----
  getSettings: () => request<Record<string, string>>('/api/settings'),

  // ---- SEO ----
  getSeo: (pagePath: string) => request<SeoResponseDTO>(`/api/seo${toQueryString({ pagePath })}`),

  // ---- Contact form ----
  submitMessage: (dto: MessageRequestDTO) =>
    request<MessageResponseDTO>('/api/messages', { method: 'POST', body: dto }),

  // ---- Analytics ----
  trackVisit: (pagePath: string, referrer?: string) =>
    request<void>('/api/analytics/track', { method: 'POST', body: { pagePath, referrer } }),
};

export { API_BASE_URL };
