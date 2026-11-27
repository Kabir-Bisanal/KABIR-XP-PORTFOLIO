"use client";

import { useEffect, useRef, useState } from "react";
import type {
  FormEvent,
  KeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import type { ProfileData } from "@/data/profile";
import type { PortfolioProject } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import type { WindowPosition } from "@/types/window";
import XpIcon from "@/components/XpIcons";

export type TerminalTarget =
  | "welcome"
  | "about"
  | "projects"
  | "resume"
  | "contact"
  | "smartstock"
  | "topicora";

type TerminalWindowProps = {
  profile: ProfileData;
  projects: PortfolioProject[];
  isActive: boolean;
  isMaximized: boolean;
  zIndex?: number;
  position: WindowPosition | null;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onOpenTarget: (target: TerminalTarget) => void;
  onTitleBarPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
};

type TerminalEntry = {
  id: number;
  command?: string;
  lines: string[];
};

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "projects",
  "skills",
  "experience",
  "open smartstock",
  "open topicora",
  "clear",
];

const ALL_COMMANDS = [
  "help",
  "whoami",
  "about",
  "experience",
  "skills",
  "projects",
  "socials",
  "contact",
  "open welcome",
  "open about",
  "open projects",
  "open smartstock",
  "open topicora",
  "open resume",
  "open contact",
  "ver",
  "clear",
  "cls",
  "exit",
];

const INITIAL_HISTORY: TerminalEntry[] = [
  {
    id: 1,
    lines: [
      "Microsoft Windows XP [Portfolio Version 2.0]",
      "(C) Kabir Bisanal. Interactive Portfolio Shell.",
      "",
      'Type "help" for commands, or click a shortcut below.',
    ],
  },
];

export default function TerminalWindow({
  profile,
  projects,
  isActive,
  isMaximized,
  zIndex,
  position,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onOpenTarget,
  onTitleBarPointerDown,
}: TerminalWindowProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_HISTORY);
  const [inputValue, setInputValue] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const outputEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(2);

  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [entries]);

  function executeCommand(rawCommand: string) {
    const trimmed = rawCommand.trim();
    const normalized = trimmed.toLowerCase();

    if (!trimmed) {
      return;
    }

    setCommandHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (normalized === "clear" || normalized === "cls") {
      setEntries([]);
      setInputValue("");
      return;
    }

    if (normalized === "exit" || normalized === "quit") {
      setInputValue("");
      onClose();
      return;
    }

    let outputLines: string[] = [];

    if (normalized === "help" || normalized === "?") {
      outputLines = [
        "Available commands:",
        "  whoami          Profile summary and location",
        "  experience      Internship experience at Rimbuss Pvt. Ltd.",
        "  skills          Categorized technical skills",
        "  projects        Featured projects and live URLs",
        "  socials         Email, GitHub, and LinkedIn links",
        "  open <section>  Open welcome | about | projects | smartstock | topicora | resume | contact",
        "  ver             Show portfolio version",
        "  clear           Clear terminal output",
        "  exit            Close Command Prompt",
      ];
    } else if (normalized === "whoami") {
      outputLines = [
        `${profile.name} — ${profile.professionalTitle}`,
        `Location: ${profile.location}`,
        `Education: ${profile.degree} in ${profile.branch}`,
        `           ${profile.college} (${profile.educationPeriod})`,
        `Status: ${profile.availability}`,
      ];
    } else if (normalized === "about") {
      outputLines = [
        profile.shortIntroduction,
        "",
        'Tip: run "open about" to inspect the full About Me window.',
      ];
    } else if (normalized === "experience") {
      outputLines = [
        `${profile.internship.role} @ ${profile.internship.company}`,
        `${profile.internship.period} | ${profile.internship.location}`,
        ...profile.internship.highlights.map((item) => `  - ${item}`),
      ];
    } else if (normalized === "skills") {
      outputLines = skillCategories.map(
        (group) => `${group.category}: ${group.items.join(", ")}`,
      );
    } else if (normalized === "projects") {
      outputLines = projects.flatMap((project) => [
        `[${project.category}] ${project.title} (${project.status})`,
        `  Tech: ${project.technologies.join(", ")}`,
        `  Live: ${project.demoUrl}`,
        `  Repo: ${project.githubUrl}`,
      ]);
    } else if (normalized === "socials" || normalized === "contact") {
      outputLines = [
        `Email:     ${profile.email}`,
        `GitHub:    ${profile.githubUrl}`,
        `LinkedIn:  ${profile.linkedInUrl}`,
        "Portfolio: https://kabirbisanal.com",
        "",
        'Tip: run "open contact" to open the Contact window.',
      ];
    } else if (normalized === "ver") {
      outputLines = [
        "Kabir XP Portfolio [Next.js + React + TypeScript]",
        "Hosted on Vercel at https://kabirbisanal.com",
      ];
    } else if (normalized.startsWith("open ")) {
      const target = normalized.slice(5).trim();
      const targetMap: Record<string, TerminalTarget> = {
        welcome: "welcome",
        about: "about",
        projects: "projects",
        resume: "resume",
        contact: "contact",
        smartstock: "smartstock",
        topicora: "topicora",
      };

      const matchedTarget = targetMap[target];
      if (matchedTarget) {
        onOpenTarget(matchedTarget);
        outputLines = [`Opening "${matchedTarget}" window...`];
      } else {
        outputLines = [
          `Unknown window "${target}". Try: welcome, about, projects, smartstock, topicora, resume, contact.`,
        ];
      }
    } else {
      outputLines = [
        `'${trimmed}' is not recognized as an internal or external command.`,
        'Type "help" to see available commands.',
      ];
    }

    const entryId = nextIdRef.current++;
    setEntries((prev) => [
      ...prev,
      { id: entryId, command: trimmed, lines: outputLines },
    ]);
    setInputValue("");
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    executeCommand(inputValue);
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, commandHistory.length - 1);
      setHistoryIndex(nextIndex);
      setInputValue(commandHistory[nextIndex]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputValue("");
        return;
      }
      const nextIndex = historyIndex - 1;
      setHistoryIndex(nextIndex);
      setInputValue(commandHistory[nextIndex]);
    } else if (event.key === "Tab") {
      event.preventDefault();
      const partial = inputValue.trim().toLowerCase();
      if (!partial) return;
      const match = ALL_COMMANDS.find((cmd) => cmd.startsWith(partial));
      if (match) {
        setInputValue(match);
      }
    }
  }

  return (
    <section
      className={`xp-window terminal-window ${
        isActive ? "active-window" : ""
      } ${isMaximized ? "maximized-window" : ""}`}
      style={{
        ...(position && !isMaximized
          ? {
              left: `${position.x}px`,
              top: `${position.y}px`,
              transform: "none",
            }
          : {}),
        ...(zIndex !== undefined ? { zIndex } : {}),
      }}
      onMouseDown={() => {
        onFocus();
        inputRef.current?.focus();
      }}
    >
      <header className="xp-title-bar" onPointerDown={onTitleBarPointerDown}>
        <div className="xp-title">
          <span className="title-icon" aria-hidden="true">
            <XpIcon name="terminal" size={17} />
          </span>
          C:\WINDOWS\system32\cmd.exe
        </div>

        <div className="window-controls">
          <button
            type="button"
            aria-label="Minimize Command Prompt window"
            onClick={onMinimize}
          >
            _
          </button>

          <button
            type="button"
            aria-label={
              isMaximized
                ? "Restore Command Prompt window"
                : "Maximize Command Prompt window"
            }
            onClick={onMaximize}
          >
            {isMaximized ? "❐" : "□"}
          </button>

          <button
            type="button"
            className="close-button"
            aria-label="Close Command Prompt window"
            onClick={onClose}
          >
            ×
          </button>
        </div>
      </header>

      <div className="terminal-quick-bar">
        <span>Quick commands:</span>
        {QUICK_COMMANDS.map((cmd) => (
          <button key={cmd} type="button" onClick={() => executeCommand(cmd)}>
            {cmd}
          </button>
        ))}
      </div>

      <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
        {entries.map((entry) => (
          <div key={entry.id} className="terminal-entry">
            {entry.command && (
              <div className="terminal-prompt-line">
                <span className="terminal-path">C:\Kabir\Portfolio&gt;</span>{" "}
                <span>{entry.command}</span>
              </div>
            )}
            {entry.lines.map((line, index) => (
              <div key={index} className="terminal-output-line">
                {line || "\u00A0"}
              </div>
            ))}
          </div>
        ))}

        <form className="terminal-input-form" onSubmit={handleFormSubmit}>
          <label htmlFor="xp-terminal-input" className="terminal-path">
            C:\Kabir\Portfolio&gt;
          </label>
          <input
            ref={inputRef}
            id="xp-terminal-input"
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="type a command (e.g. help)"
            autoComplete="off"
            spellCheck={false}
          />
        </form>

        <div ref={outputEndRef} />
      </div>

      <footer className="window-status-bar">
        <span>Interactive XP Command Prompt</span>
        <span>Ready</span>
      </footer>
    </section>
  );
}
