import React from 'react';
import { Layers, Server, Database, Layout, Cpu } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SKILL_DOMAINS } from '@/data/profile';

const DOMAIN_ICONS: Record<string, React.ReactNode> = {
  languages: <Cpu className="h-5 w-5 text-accent-emerald" />,
  backend: <Server className="h-5 w-5 text-accent-cyan" />,
  databases: <Database className="h-5 w-5 text-accent-emerald" />,
  frontend: <Layout className="h-5 w-5 text-accent-cyan" />,
  devops: <Layers className="h-5 w-5 text-accent-emerald" />,
};

export const SkillsSection: React.FC = () => {
  const { lang, t } = useApp();

  return (
    <section id="skills" className="border-b border-border-subtle py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-emerald">
              {t.skills.sectionTag}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary">
              {t.skills.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
              {t.skills.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs">
            <span className="flex items-center gap-1.5 text-text-primary">
              <span className="h-2 w-2 rounded-full bg-accent-emerald" />
              {t.skills.coreBadge}
            </span>
            <span className="flex items-center gap-1.5 text-text-muted">
              <span className="h-2 w-2 rounded-full bg-accent-cyan/60" />
              {t.skills.workingBadge}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_DOMAINS.map((domain) => (
            <div
              key={domain.id}
              className="theme-card flex flex-col justify-between border border-border-subtle bg-bg-card p-6 transition-colors hover:border-border-strong"
            >
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary">
                    {DOMAIN_ICONS[domain.id]}
                  </div>
                  <h3 className="text-base font-semibold text-text-primary">
                    {domain.title[lang]}
                  </h3>
                </div>

                <p className="mb-5 text-xs leading-relaxed text-text-secondary">
                  {domain.description[lang]}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {domain.skills.map((skill) => {
                  const isCore = skill.depth === 'core';
                  return (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium ${
                        isCore
                          ? 'border-accent-emerald/45 bg-accent-emerald/15 text-text-primary'
                          : 'border-border-subtle bg-bg-secondary text-text-secondary'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isCore ? 'bg-accent-emerald' : 'bg-accent-cyan/60'
                        }`}
                      />
                      {skill.name}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
