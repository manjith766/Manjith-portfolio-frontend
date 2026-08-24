import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api';
import type { ResumeResponseDTO, SocialLinkResponseDTO } from '../types/api';

interface SiteDataValue {
  socialLinks: SocialLinkResponseDTO[];
  resume: ResumeResponseDTO | null;
  loaded: boolean;
}

const SiteDataContext = createContext<SiteDataValue>({ socialLinks: [], resume: null, loaded: false });

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [socialLinks, setSocialLinks] = useState<SocialLinkResponseDTO[]>([]);
  const [resume, setResume] = useState<ResumeResponseDTO | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled([api.getSocialLinks(), api.getResume()]).then(([linksResult, resumeResult]) => {
      if (cancelled) return;
      if (linksResult.status === 'fulfilled') setSocialLinks(linksResult.value);
      if (resumeResult.status === 'fulfilled') setResume(resumeResult.value);
      setLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return <SiteDataContext.Provider value={{ socialLinks, resume, loaded }}>{children}</SiteDataContext.Provider>;
}

/**
 * `find(keyword, fallbackUrl)` looks up a social link by a case-insensitive
 * substring match on its `platform` field (e.g. "GitHub", "LinkedIn",
 * "WhatsApp") and falls back to the static profile.ts value if the backend
 * hasn't got that platform configured yet (or hasn't loaded).
 */
export function useSocialLinks() {
  const { socialLinks } = useContext(SiteDataContext);
  const find = (keyword: string, fallbackUrl: string) => {
    const match = socialLinks.find((link) => link.platform.toLowerCase().includes(keyword.toLowerCase()));
    return match?.url ?? fallbackUrl;
  };
  return { socialLinks, find };
}

export function useResume() {
  const { resume } = useContext(SiteDataContext);
  return resume;
}
