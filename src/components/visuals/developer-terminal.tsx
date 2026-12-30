"use client";

import { useState, useRef, type FormEvent } from "react";
import { CornerDownLeft, Terminal } from "lucide-react";

import { cn } from "@/lib/utils";

interface TerminalEntry {
  id: number;
  command: string;
  lines: Array<{
    text: string;
    tone?: "default" | "accent" | "mint" | "muted";
  }>;
}

const COMMAND_OUTPUTS: Record<
  string,
  Array<{ text: string; tone?: "default" | "accent" | "mint" | "muted" }>
> = {
  whoami: [
    { text: "Lathika Kotian", tone: "mint" },
    {
      text: "Software Developer · SharpSuite Business Solutions LLP",
      tone: "default",
    },
    {
      text: "Path: Frontend Developer Intern (6m) → Software Developer",
      tone: "accent",
    },
  ],
  stack: [
    {
      text: "frontend  → React · Next.js · Tailwind CSS · JS · HTML/CSS",
      tone: "accent",
    },
    {
      text: "backend   → Python · Java · API integration",
      tone: "default",
    },
    {
      text: "concepts  → Microservices (exposure) · Service-based arch",
      tone: "accent",
    },
    {
      text: "database  → PostgreSQL · Sequelize · MySQL · MongoDB",
      tone: "mint",
    },
    {
      text: "design    → Figma · Git · VS Code · Postman · Docker",
      tone: "muted",
    },
  ],
  projects: [
    {
      text: "PRO 01 Invocreto        [Current · invocreto.com]",
      tone: "mint",
    },
    {
      text: "PRO 02 IndiaCorporates  [Previous · indiacorporates.com]",
      tone: "accent",
    },
    {
      text: "APP 01 VolunteerConnect [React · Tailwind · PostgreSQL]",
      tone: "mint",
    },
    {
      text: "APP 02 RestEZ           [Flutter · Dart · Firebase]",
      tone: "default",
    },
    {
      text: "APP 03 MediWise         [Android · PDF Rx · Live Chat]",
      tone: "accent",
    },
    { text: "APP 04 LatZio           [Social Media Web App]", tone: "default" },
    { text: "APP 05 Library System   [Python Application]", tone: "muted" },
  ],
  awards: [
    { text: "★ Best Student Award — Top 3 Runner Up (2024)", tone: "mint" },
    { text: "★ Research Paper — 3rd Position, ACP 2024", tone: "default" },
    { text: "★ Smart India Hackathon 2024 — Participant", tone: "accent" },
  ],
  help: [
    { text: "Available commands:", tone: "muted" },
    { text: "  whoami   stack   projects   awards   clear", tone: "mint" },
  ],
};

const QUICK_COMMANDS = ["whoami", "stack", "projects", "awards"] as const;

export function DeveloperTerminal({ className }: { className?: string }) {
  const nextId = useRef(2);
  const inputRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: "whoami",
      lines: COMMAND_OUTPUTS.whoami ?? [],
    },
  ]);

  const execute = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output = COMMAND_OUTPUTS[cmd] ?? [
      {
        text: `command not found: ${cmd}. Try: whoami, stack, projects, awards, help, clear`,
        tone: "muted" as const,
      },
    ];

    setHistory((prev) => [
      ...prev.slice(-2),
      { id: nextId.current++, command: cmd, lines: output },
    ]);
    setInput("");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    execute(input);
  };

  return (
    <div
      data-cursor="TYPE"
      onClick={() => inputRef.current?.focus()}
      className={cn(
        "shadow-editorial w-full overflow-hidden rounded-xl border border-border bg-chrome/95 backdrop-blur-md transition-colors",
        className,
      )}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-border bg-card/90 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#ef4444]/80" />
            <span className="size-2.5 rounded-full bg-[#f59e0b]/80" />
            <span className="size-2.5 rounded-full bg-highlight/85" />
          </span>
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
            <Terminal className="size-3 text-highlight" aria-hidden="true" />
            <span>lathika@portfolio:~</span>
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
          Interactive
        </span>
      </div>

      {/* Terminal body */}
      <div className="space-y-3 p-4 font-mono text-xs leading-relaxed">
        {history.map((entry) => (
          <div key={entry.id} className="space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-highlight">$</span>
              <span className="text-foreground">{entry.command}</span>
            </div>
            <div className="space-y-0.5 pl-4">
              {entry.lines.map((line, idx) => (
                <p
                  key={`${entry.id}-${idx}`}
                  className={cn(
                    line.tone === "mint" && "text-highlight",
                    line.tone === "accent" && "text-accent",
                    line.tone === "muted" && "text-muted-foreground",
                    (!line.tone || line.tone === "default") &&
                      "text-foreground/90",
                  )}
                >
                  {line.text}
                </p>
              ))}
            </div>
          </div>
        ))}

        {/* Prompt input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <span className="text-highlight" aria-hidden="true">
            $
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Run a portfolio terminal command"
            placeholder="type a command (e.g. stack)"
            spellCheck={false}
            autoComplete="off"
            className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Execute command"
            className="inline-flex size-6 shrink-0 items-center justify-center rounded border border-border text-muted-foreground transition-colors hover:border-highlight/60 hover:text-highlight"
          >
            <CornerDownLeft className="size-3" aria-hidden="true" />
          </button>
        </form>

        {/* Quick command pills */}
        <div className="flex flex-wrap gap-1.5 border-t border-border/70 pt-2.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                execute(cmd);
              }}
              className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors hover:border-highlight/60 hover:text-highlight"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
