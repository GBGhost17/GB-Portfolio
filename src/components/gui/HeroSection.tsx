import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Github, Linkedin, MapPin } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { PROFILE_DATA } from '@/data/profile';

export const HeroSection: React.FC = () => {
  const { lang, t } = useApp();
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE_DATA.contact.email}`;
    }
  };

  return (
    <section id="about" className="relative overflow-hidden border-b border-border-subtle py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Branding & Value Proposition */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-emerald/35 bg-accent-emerald/10 px-3.5 py-1 font-mono text-xs font-medium text-accent-emerald">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent-emerald" />
              <span>{PROFILE_DATA.availability[lang]}</span>
            </div>

            <p className="mb-2 font-mono text-sm uppercase tracking-wider text-accent-cyan">
              {t.hero.greeting}
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              {PROFILE_DATA.fullName}{' '}
              <span className="block font-mono text-2xl font-semibold text-accent-emerald sm:mt-2 sm:inline sm:text-4xl">
                ({PROFILE_DATA.nickname})
              </span>
            </h1>

            {/* Target Roles Badges */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {PROFILE_DATA.roles.map((role) => (
                <span
                  key={role}
                  className="rounded-md border border-border-subtle bg-bg-secondary px-3 py-1 font-mono text-xs font-medium text-text-primary"
                >
                  {role}
                </span>
              ))}
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {PROFILE_DATA.tagline[lang]}
            </p>

            {/* Primary GUI Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent-emerald px-5 py-3 text-sm font-semibold text-zinc-950 transition-all hover:brightness-110"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary px-4 py-3 font-mono text-xs font-medium text-text-primary transition-colors hover:border-accent-emerald hover:text-accent-emerald"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent-emerald" />
                    <span className="text-accent-emerald">{t.hero.emailCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-text-muted" />
                    <span>{t.hero.copyEmail}</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE_DATA.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg border border-border-subtle bg-bg-secondary p-3 text-text-secondary transition-colors hover:border-accent-emerald hover:text-accent-emerald"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE_DATA.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg border border-border-subtle bg-bg-secondary p-3 text-text-secondary transition-colors hover:border-accent-emerald hover:text-accent-emerald"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Engineer Avatar Frame */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="group relative w-full max-w-[340px]">
              {/* Ambient Emerald-Cyan Backglow */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-accent-emerald/35 via-accent-cyan/20 to-transparent opacity-75 blur-lg transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="theme-card relative overflow-hidden rounded-2xl border border-border-strong bg-bg-card p-3">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary">
                  {!imgError ? (
                    <img
                      src={PROFILE_DATA.avatar.url}
                      alt={PROFILE_DATA.avatar.alt}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-bg-secondary font-mono">
                      <span className="text-5xl font-bold tracking-tighter text-accent-emerald">
                        GB
                      </span>
                      <span className="mt-2 text-xs text-text-muted">
                        @{PROFILE_DATA.githubHandle}
                      </span>
                    </div>
                  )}
                </div>

                {/* Compact Identity Caption Bar */}
                <div className="mt-3 flex items-center justify-between px-1.5 py-1">
                  <div>
                    <div className="text-sm font-semibold text-text-primary">
                      {PROFILE_DATA.fullName}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 text-xs text-text-muted">
                      <MapPin className="h-3 w-3 text-accent-emerald" />
                      <span>{PROFILE_DATA.location[lang]}</span>
                    </div>
                  </div>

                  <span className="rounded-md border border-accent-emerald/30 bg-accent-emerald/10 px-2.5 py-1 font-mono text-xs font-semibold text-accent-emerald">
                    @{PROFILE_DATA.githubHandle}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};