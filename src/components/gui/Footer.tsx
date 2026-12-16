import React from 'react';
import { useApp } from '@/context/AppContext';
import { PROFILE_DATA } from '@/data/profile';

export const Footer: React.FC = () => {
  const { t } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="font-mono text-xs text-text-muted">
          © {year} {PROFILE_DATA.fullName} ({PROFILE_DATA.nickname}). {t.footer.rights}
        </div>
        <div className="font-mono text-xs text-text-muted">{t.footer.builtWith}</div>
      </div>
    </footer>
  );
};
