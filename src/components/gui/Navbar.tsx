import React, { useState } from 'react';
import { Terminal, Globe, Menu, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { PROFILE_DATA } from '@/data/profile';

export const Navbar: React.FC = () => {
  const { lang, toggleLang, setViewMode, t } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#about', label: t.nav.about },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#education', label: t.nav.education },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-bg-primary/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#about"
          className="group flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-text-primary"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-accent-emerald/15 text-accent-emerald transition-transform group-hover:scale-105">
            GB
          </span>
          <div className="flex flex-col">
            <span className="leading-none">{PROFILE_DATA.nickname}</span>
            <span className="text-[11px] font-normal text-text-muted">
              {PROFILE_DATA.fullName}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-accent-emerald"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* System Controls (Pure CLI Switcher + i18n Switcher) */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            onClick={() => setViewMode('cli')}
            type="button"
            title="Switch to Interactive CLI Shell"
            className="flex items-center gap-1.5 rounded-md border border-border-strong bg-accent-emerald/10 px-3 py-1.5 font-mono text-xs font-medium text-accent-emerald transition-colors hover:bg-accent-emerald/20"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>{t.controls.switchToCli}</span>
          </button>

          <button
            onClick={toggleLang}
            type="button"
            aria-label="Toggle Language"
            className="flex items-center gap-1.5 rounded-md border border-border-subtle bg-bg-secondary px-3 py-1.5 font-mono text-xs font-semibold text-accent-cyan transition-colors hover:border-accent-cyan hover:bg-accent-cyan/10"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'EN → VI' : 'VI → EN'}</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-md border border-border-subtle p-2 text-text-secondary hover:text-text-primary md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-b border-border-subtle bg-bg-secondary px-4 py-4 md:hidden">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-text-secondary hover:text-accent-emerald"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center border-t border-border-subtle pt-4">
            <button
              onClick={toggleLang}
              type="button"
              className="flex w-full items-center justify-center gap-1.5 rounded border border-border-subtle bg-bg-primary px-3 py-2 font-mono text-xs font-semibold text-accent-cyan"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'EN → VI' : 'VI → EN'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
