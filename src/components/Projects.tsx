import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { api } from '../lib/api';
import { useApi } from '../hooks/useApi';
import { useInView } from '../hooks/useInView';
import { SectionError, SectionLoading } from './SectionState';
import type { ProjectResponseDTO } from '../types/api';

export default function Projects() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const { data: page, loading, error, reload } = useApi(() => api.getProjects({ size: 12 }), []);
  const [details, setDetails] = useState<Record<string, ProjectResponseDTO>>({});

  // The list endpoint deliberately omits githubUrl/liveDemoUrl/features to keep
  // list payloads small (see ProjectSummaryResponseDTO javadoc on the backend),
  // so we fetch the full detail per project for the card content below.
  useEffect(() => {
    if (!page) return;
    let cancelled = false;
    Promise.all(page.content.map((p) => api.getProject(p.slug))).then((results) => {
      if (cancelled) return;
      setDetails(Object.fromEntries(results.map((r) => [r.slug, r])));
    });
    return () => {
      cancelled = true;
    };
  }, [page]);

  return (
    <section id="projects" className="section" ref={ref}>
      <p className="section-eyebrow">Projects</p>
      <h2 className="section-title">Featured work</h2>
      <p className="section-subtitle">Real systems, not tutorials.</p>

      {loading && <SectionLoading label="Loading projects…" />}
      {error && <SectionError message={error} onRetry={reload} />}
      {!loading && !error && page && page.content.length === 0 && (
        <p className="text-sm text-slate-400">No projects published yet.</p>
      )}

      {!loading && !error && page && page.content.length > 0 && (
        <div className="grid md:grid-cols-2 gap-8">
          {page.content.map((project, i) => {
            const detail = details[project.slug];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="glass-card p-8 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  {project.isFeatured && (
                    <span className="chip !border-transparent text-white bg-gradient-to-r from-emerald-500 to-teal-500">
                      Featured
                    </span>
                  )}
                  {detail?.githubUrl && (
                    <a
                      href={detail.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="text-slate-400 hover:text-primary transition-colors ml-auto"
                    >
                      <Github size={20} />
                    </a>
                  )}
                </div>

                <h3 className="font-display text-xl font-semibold mb-3">{project.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-5">{project.shortDescription}</p>

                {detail?.features && detail.features.length > 0 && (
                  <ul className="space-y-2 mb-6 text-sm text-slate-600 dark:text-slate-300">
                    {detail.features.slice(0, 5).map((f) => (
                      <li key={f} className="flex gap-2">
                        <span className="text-primary mt-1.5 h-1 w-1 rounded-full bg-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.skillNames.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex gap-3">
                  {detail?.githubUrl && (
                    <a href={detail.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost !py-2 text-sm">
                      <Github size={16} /> Code
                    </a>
                  )}
                  {detail?.liveDemoUrl && (
                    <a href={detail.liveDemoUrl} target="_blank" rel="noreferrer" className="btn-ghost !py-2 text-sm">
                      <ExternalLink size={16} /> Live
                    </a>
                  )}
                  <a href="#contact" className="btn-primary !py-2 text-sm">
                    Discuss this <ArrowUpRight size={15} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
