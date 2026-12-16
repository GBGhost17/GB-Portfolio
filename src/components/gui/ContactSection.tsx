import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, Check, Copy, ExternalLink } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { PROFILE_DATA } from '@/data/profile';

export const ContactSection: React.FC = () => {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE_DATA.contact.email}`;
    }
  };

  const handleMailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Contact] Inquiry from ${senderName || 'Recruiter / Collaborator'}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName}
Reply-To: ${senderEmail}

Message:
${message}`
    );
    setSubmittedNotice(true);
    window.location.href = `mailto:${PROFILE_DATA.contact.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setSubmittedNotice(false), 4000);
  };

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-cyan">
            {t.contact.sectionTag}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary">
            {t.contact.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="theme-card flex items-center justify-between border border-border-subtle bg-bg-card p-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent-emerald/35 bg-accent-emerald/15 text-accent-emerald">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-text-muted">
                    {t.contact.emailCardTitle}
                  </div>
                  <a
                    href={`mailto:${PROFILE_DATA.contact.email}`}
                    className="font-mono text-sm font-semibold text-text-primary hover:text-accent-emerald"
                  >
                    {PROFILE_DATA.contact.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                title={t.hero.copyEmail}
                className="rounded-md border border-border-subtle bg-bg-secondary p-2 text-text-secondary transition-colors hover:border-accent-emerald hover:text-accent-emerald"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-accent-emerald" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <a
              href={PROFILE_DATA.contact.github}
              target="_blank"
              rel="noreferrer"
              className="theme-card flex items-center justify-between border border-border-subtle bg-bg-card p-5 transition-colors hover:border-border-strong"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-text-primary">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-text-muted">
                    {t.contact.githubCardTitle}
                  </div>
                  <div className="font-mono text-sm font-semibold text-text-primary">
                    github.com/{PROFILE_DATA.githubHandle}
                  </div>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-text-muted" />
            </a>

            <a
              href={PROFILE_DATA.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="theme-card flex items-center justify-between border border-border-subtle bg-bg-card p-5 transition-colors hover:border-border-strong"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-accent-cyan">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-text-muted">
                    {t.contact.linkedinCardTitle}
                  </div>
                  <div className="font-mono text-sm font-semibold text-text-primary">
                    Gia Bảo Phạm
                  </div>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-text-muted" />
            </a>
          </div>

          <div className="theme-card border border-border-subtle bg-bg-card p-6 sm:p-8 lg:col-span-7">
            <h3 className="mb-5 font-mono text-sm font-semibold text-text-primary">
              {t.contact.directMessageTitle}
            </h3>

            <form onSubmit={handleMailSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={t.contact.namePlaceholder}
                  className="w-full rounded-lg border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/50 focus:border-accent-emerald focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder={t.contact.emailPlaceholder}
                  className="w-full rounded-lg border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/50 focus:border-accent-emerald focus:outline-none"
                />
              </div>

              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                className="w-full rounded-lg border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/50 focus:border-accent-emerald focus:outline-none"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent-emerald px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.contact.sendBtn}</span>
                </button>

                {submittedNotice && (
                  <span className="font-mono text-xs text-accent-emerald">
                    {t.contact.sentSuccess}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
