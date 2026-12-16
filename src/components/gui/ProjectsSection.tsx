import React, { useState } from 'react';
import { ExternalLink, FolderGit2, GitBranch, CheckCircle2, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { PROJECTS_DATA } from '@/data/profile';

export const ProjectsSection: React.FC = () => {
  const { lang, t } = useApp();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    quizforge: true,
    'ghost-tv': true,
  });

  const toggleDetails = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" className="border-b border-border-subtle py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-cyan">
            {t.projects.sectionTag}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary">
            {t.projects.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
            {t.projects.subtitle}
          </p>
        </div>

        <div className="space-y-8">
          {PROJECTS_DATA.map((project, index) => {
            const isExpanded = !!expandedIds[project.id];
            const isCompleted = project.status === 'completed';

            return (
              <article
                key={project.id}
                className="theme-card overflow-hidden border border-border-subtle bg-bg-card transition-all hover:border-border-strong"
              >
                <div className="border-b border-border-subtle bg-bg-secondary/75 p-6 sm:px-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-accent-emerald">
                          PROJECT_0{index + 1}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                            isCompleted
                              ? 'border-accent-emerald/35 bg-accent-emerald/15 text-accent-emerald'
                              : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <Clock className="h-3 w-3" />
                          )}
                          {isCompleted ? t.projects.statusCompleted : t.projects.statusInProgress}
                        </span>
                        <span className="font-mono text-xs text-text-muted">
                          • {project.role[lang]}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-text-primary">{project.title}</h3>
                      <p className="mt-1 text-sm text-text-secondary">{project.subtitle[lang]}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-primary px-4 py-2 font-mono text-xs font-medium text-text-primary transition-colors hover:border-accent-emerald hover:text-accent-emerald"
                      >
                        <FolderGit2 className="h-4 w-4 text-accent-emerald" />
                        <span>{t.projects.sourceCode}</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-accent-emerald/15 px-4 py-2 font-mono text-xs font-medium text-accent-emerald transition-colors hover:bg-accent-emerald/25"
                        >
                          <span>{t.projects.liveDemo}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border-subtle bg-bg-primary px-2.5 py-1 font-mono text-xs text-accent-cyan"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 sm:px-8">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="rounded-lg border border-border-subtle bg-bg-primary/60 p-4">
                      <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                        {t.projects.problemLabel}
                      </h4>
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {project.architecture.problem[lang]}
                      </p>
                    </div>

                    <div className="rounded-lg border border-border-subtle bg-bg-primary/60 p-4">
                      <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent-emerald">
                        {t.projects.solutionLabel}
                      </h4>
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {project.architecture.solution[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => toggleDetails(project.id)}
                      className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent-emerald hover:underline"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      <span>{t.projects.highlightsLabel}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>

                    {isExpanded && (
                      <ul className="mt-3.5 space-y-2.5 border-l-2 border-accent-emerald/45 pl-4">
                        {project.architecture.highlights[lang].map((point, i) => (
                          <li key={i} className="text-sm leading-relaxed text-text-secondary">
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
