import React, { useState } from 'react';
import { GraduationCap, Target, BookOpen, Eye, EyeOff, Compass } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { EDUCATION_DATA } from '@/data/profile';

export const EducationSection: React.FC = () => {
  const { lang, t } = useApp();
  const [showMetrics, setShowMetrics] = useState(true);

  return (
    <section id="education" className="border-b border-border-subtle py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-emerald">
              {t.education.sectionTag}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary">
              {t.education.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
              {t.education.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowMetrics(!showMetrics)}
            className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary px-3.5 py-2 font-mono text-xs font-medium text-text-secondary transition-colors hover:border-accent-emerald hover:text-accent-emerald"
          >
            {showMetrics ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{showMetrics ? t.education.hideGpa : t.education.toggleGpa}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Academic Card */}
          <div className="theme-card border border-border-subtle bg-bg-card p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent-emerald/35 bg-accent-emerald/15 text-accent-emerald">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-primary">
                    {EDUCATION_DATA.institution[lang]}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent-cyan">
                    {EDUCATION_DATA.degree[lang]}
                  </p>
                  <p className="mt-1 font-mono text-xs text-text-muted">{EDUCATION_DATA.period}</p>
                </div>
              </div>

              {showMetrics && (
                <div className="flex items-center gap-3 rounded-lg border border-accent-emerald/35 bg-accent-emerald/10 px-4 py-2.5 font-mono">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-text-muted">
                      {t.education.gpaLabel}
                    </div>
                    <div className="text-base font-bold text-accent-emerald">
                      {EDUCATION_DATA.gpa}
                    </div>
                  </div>
                  <div className="h-7 w-px bg-border-subtle" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-text-muted">
                      {t.education.creditsLabel}
                    </div>
                    <div className="text-sm font-semibold text-text-primary">
                      {EDUCATION_DATA.credits}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-7 border-t border-border-subtle pt-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                <BookOpen className="h-4 w-4 text-accent-emerald" />
                <span>{t.education.focusLabel}</span>
              </div>
              <ul className="space-y-2.5">
                {EDUCATION_DATA.focusAreas[lang].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-emerald" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Career Objective Card (Pure GUI Badges — no CLI syntax) */}
          <div className="theme-card flex flex-col justify-between border border-border-subtle bg-bg-card p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-accent-cyan/35 bg-accent-cyan/10 text-accent-cyan">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">
                  {t.education.objectiveLabel}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                {EDUCATION_DATA.careerObjective[lang]}
              </p>
            </div>

            <div className="mt-6 border-t border-border-subtle pt-4">
              <div className="mb-2.5 flex items-center gap-1.5 text-xs font-medium text-text-muted">
                <Compass className="h-3.5 w-3.5 text-accent-emerald" />
                <span>{lang === 'vi' ? 'Vị trí định hướng:' : 'Target Engineering Tracks:'}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Software Engineer', 'Backend Engineer', 'Full-Stack Developer'].map((track) => (
                  <span
                    key={track}
                    className="rounded-md border border-accent-emerald/30 bg-accent-emerald/10 px-2.5 py-1 text-xs font-medium text-accent-emerald"
                  >
                    {track}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
