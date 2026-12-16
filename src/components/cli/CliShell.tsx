import React, { useEffect, useRef, useState } from 'react';
import { Monitor, Globe, Terminal as TerminalIcon } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { COMMAND_REGISTRY, OutputLine, resolveCommand } from '@/cli/commandRegistry';
import { VFS_TREE, VfsDirectory } from '@/cli/vfs';
import { PROFILE_DATA } from '@/data/profile';

interface HistoryEntry {
  id: string;
  cwd: VfsDirectory;
  command: string;
  outputs: OutputLine[];
}

export const CliShell: React.FC = () => {
  const { lang, setLang, toggleLang, setViewMode } = useApp();
  const [cwd, setCwd] = useState<VfsDirectory>('~');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyPointer, setHistoryPointer] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const bootedRef = useRef(false);

  useEffect(() => {
  if (bootedRef.current) return;
  bootedRef.current = true;

  const runAutoNeofetch = async () => {
    const { command, args } = resolveCommand('/neofetch');
    if (!command) return;

    const outputs = await command.execute(args, {
      lang,
      setLang,
      setViewMode,
      cwd: '~',
      setCwd,
      clearHistory: () => setHistory([]),
      copyToClipboard,
    });

    setHistory([
      {
        id: 'boot-neofetch',
        cwd: '~',
        command: '/neofetch',
        outputs,
      },
    ]);
  };

  runAutoNeofetch();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

  useEffect(() => {
    if (history.length > 1) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  // Keep focus on input when clicking empty terminal space
  const handleTerminalClick = () => {
    const selection = window.getSelection();
    if (!selection || selection.toString().length === 0) {
      inputRef.current?.focus();
    }
  };

  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  };

  const executeInput = async (raw: string) => {
    const trimmed = raw.trim();
    const entryId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    if (!trimmed) {
      setHistory((prev) => [...prev, { id: entryId, cwd, command: '', outputs: [] }]);
      return;
    }

    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryPointer(-1);

    const { command, args, cmdToken } = resolveCommand(trimmed);

    if (!command) {
      const errorMsg: OutputLine[] = [
        {
          text:
            lang === 'vi'
              ? `Lệnh không hợp lệ: "${cmdToken}". Gõ "/help" để xem danh sách các lệnh được hỗ trợ.`
              : `Command not found: "${cmdToken}". Type "/help" to view available commands.`,
          tone: 'error',
        },
      ];
      setHistory((prev) => [...prev, { id: entryId, cwd, command: trimmed, outputs: errorMsg }]);
      return;
    }

    let cleared = false;
    const outputs = await command.execute(args, {
      lang,
      setLang,
      setViewMode,
      cwd,
      setCwd,
      clearHistory: () => {
        cleared = true;
        setHistory([]);
      },
      copyToClipboard,
    });

    if (!cleared) {
      setHistory((prev) => [...prev, { id: entryId, cwd, command: trimmed, outputs }]);
    }
  };

  const handleKeyDown = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const current = input;
      setInput('');
      await executeInput(current);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIdx = Math.min(historyPointer + 1, cmdHistory.length - 1);
        setHistoryPointer(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyPointer > 0) {
        const nextIdx = historyPointer - 1;
        setHistoryPointer(nextIdx);
        setInput(cmdHistory[nextIdx]);
      } else if (historyPointer === 0) {
        setHistoryPointer(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const parts = input.trimStart().split(/\s+/);
      if (parts.length === 1) {
        const token = parts[0].toLowerCase();
        const prefix = token.startsWith('/') ? token : `/${token}`;
        const match = COMMAND_REGISTRY.find((c) => c.name.startsWith(prefix));
        if (match) {
          setInput(`${match.name} `);
        }
      } else if (parts.length === 2) {
        const argPrefix = parts[1].toLowerCase();
        const files = VFS_TREE[cwd] || [];
        const fileMatch = files.find((f) => f.name.toLowerCase().startsWith(argPrefix));
        if (fileMatch) {
          setInput(`${parts[0]} ${fileMatch.name}`);
        }
      }
    } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setHistory([]);
    }
  };

  const getToneClass = (tone?: OutputLine['tone']) => {
    switch (tone) {
      case 'accent':
        return 'text-accent-emerald font-semibold';
      case 'cyan':
        return 'text-accent-cyan font-medium';
      case 'muted':
        return 'text-text-muted/75';
      case 'error':
        return 'text-rose-400';
      case 'success':
        return 'text-emerald-400';
      default:
        return 'text-text-primary/90';
    }
  };

  const quickCommands = ['/help', '/whoami', '/skills', '/projects', '/education', '/gpa', '/contact'];

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-bg-primary font-mono text-text-primary">
      {/* Minimal Terminal Window Top Bar */}
      <header className="flex h-11 shrink-0 items-center justify-between border-b border-border-subtle bg-bg-secondary px-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <TerminalIcon className="h-3.5 w-3.5 text-accent-emerald" />
            <span>
              {PROFILE_DATA.nickname.toLowerCase()}@portfolio:{cwd} — interactive-shell
            </span>
          </div>
        </div>

        {/* Pure Mode & Language Switchers */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 rounded border border-border-subtle bg-bg-primary px-2.5 py-1 text-xs text-accent-cyan transition-colors hover:border-accent-cyan"
            title="Switch Language"
          >
            <Globe className="h-3 w-3" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('gui')}
            className="inline-flex items-center gap-1.5 rounded border border-border-strong bg-accent-emerald/10 px-3 py-1 text-xs font-medium text-accent-emerald transition-colors hover:bg-accent-emerald/20"
            title="Switch to Graphical Interface"
          >
            <Monitor className="h-3.5 w-3.5" />
            <span>GUI Mode</span>
          </button>
        </div>
      </header>

      {/* Main Scrollable Terminal Buffer */}
      <div
        onClick={handleTerminalClick}
        className="cli-scrollbar flex-1 cursor-text overflow-y-auto px-4 py-5 text-xs leading-relaxed sm:px-8 sm:py-6 sm:text-sm"
      >
        <div className="mx-auto max-w-5xl space-y-5">
          {/* System Boot Banner & Command Guide */}
          <div className="rounded border border-border-subtle bg-bg-secondary/70 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
              <span className="font-semibold text-accent-emerald">
                GBGhost OS v2.0.0 — Interactive Engineering Portfolio Shell
              </span>
              <span className="text-xs text-text-muted">
                {PROFILE_DATA.fullName} ({PROFILE_DATA.nickname})
              </span>
            </div>

            <div className="mt-3 space-y-1.5 text-xs text-text-secondary sm:text-[13px]">
              {lang === 'vi' ? (
                <>
                  <p>
                    Chào mừng đến với môi trường dòng lệnh tương tác. Toàn bộ thông tin hồ sơ được
                    truy xuất trực tiếp qua câu lệnh.
                  </p>
                  <p className="text-text-primary">
                    • Nhập <span className="font-bold text-accent-cyan">/help</span> để xem danh
                    sách toàn bộ lệnh và hướng dẫn chi tiết.
                  </p>
                  <p className="text-text-muted">
                    • Hỗ trợ phím <span className="text-accent-emerald">Tab</span> để tự động hoàn
                    thành lệnh, phím <span className="text-accent-emerald">↑ / ↓</span> để duyệt
                    lịch sử lệnh, hoặc <span className="text-accent-emerald">/gui</span> để chuyển
                    sang giao diện đồ họa.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Welcome to the interactive portfolio shell. All profile data, architectural
                    case studies, and credentials are queried via commands.
                  </p>
                  <p className="text-text-primary">
                    • Type <span className="font-bold text-accent-cyan">/help</span> to list all
                    available commands and usage instructions.
                  </p>
                  <p className="text-text-muted">
                    • Supports <span className="text-accent-emerald">Tab</span> autocompletion,{' '}
                    <span className="text-accent-emerald">↑ / ↓</span> history navigation, or{' '}
                    <span className="text-accent-emerald">/gui</span> to switch to Graphical Mode.
                  </p>
                </>
              )}
            </div>

            {/* Quick Command Reference Bar (Executes directly into CLI) */}
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-3">
              <span className="text-[11px] uppercase tracking-wider text-text-muted">
                {lang === 'vi' ? 'Lệnh nhanh:' : 'Quick commands:'}
              </span>
              {quickCommands.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    executeInput(cmd);
                    inputRef.current?.focus();
                  }}
                  className="rounded border border-border-subtle bg-bg-primary px-2 py-0.5 text-xs text-accent-cyan transition-colors hover:border-accent-emerald hover:text-accent-emerald"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Command Execution History */}
          {history.map((item) => (
            <div key={item.id} className="space-y-1.5">
              {/* Prompt Line */}
              <div className="flex items-center gap-2">
                <span className="font-semibold text-accent-emerald">gbghost@portfolio</span>
                <span className="text-text-muted">:</span>
                <span className="font-semibold text-accent-cyan">{item.cwd}</span>
                <span className="text-text-muted">$</span>
                <span className="text-text-primary">{item.command}</span>
              </div>

              {/* Output Block */}
              {item.outputs.length > 0 && (
                <div className="space-y-1 pl-2 sm:pl-4">
                  {item.outputs.map((line, idx) => (
                    <div
                      key={idx}
                      className={`whitespace-pre-wrap break-words ${getToneClass(line.tone)}`}
                    >
                      {line.text}
                      {line.link && (
                        <a
                          href={line.link.url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-accent-cyan underline decoration-accent-cyan/50 underline-offset-4 hover:text-accent-emerald"
                        >
                          {line.link.label}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Active Prompt Input Line */}
          <div className="flex items-center gap-2 pt-1">
            <span className="shrink-0 font-semibold text-accent-emerald">gbghost@portfolio</span>
            <span className="text-text-muted">:</span>
            <span className="shrink-0 font-semibold text-accent-cyan">{cwd}</span>
            <span className="text-text-muted">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              aria-label="Terminal Command Input"
              placeholder={lang === 'vi' ? 'Nhập /help để bắt đầu...' : 'Type /help to begin...'}
              className="w-full bg-transparent text-text-primary placeholder:text-text-muted/40 focus:outline-none"
            />
          </div>

          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
};
