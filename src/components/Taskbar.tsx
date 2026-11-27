"use client";

import TaskbarClock from "@/components/TaskbarClock";
import XpIcon from "@/components/XpIcons";

type TaskbarProps = {
  startMenuOpen: boolean;
  soundMuted: boolean;

  welcomeOpen: boolean;
  welcomeMinimized: boolean;

  aboutOpen: boolean;
  aboutMinimized: boolean;

  projectsOpen: boolean;
  projectsMinimized: boolean;

  resumeOpen: boolean;
  resumeMinimized: boolean;

  contactOpen: boolean;
  contactMinimized: boolean;

  projectDetailsOpen: boolean;
  projectDetailsMinimized: boolean;
  selectedProjectTitle: string;

  terminalOpen: boolean;
  terminalMinimized: boolean;

  activeWindow: string;

  onToggleStartMenu: () => void;
  onToggleSound: () => void;
  onShowDesktop: () => void;
  onOpenWelcome: () => void;
  onOpenTerminal: () => void;

  onWelcomeTaskbarClick: () => void;
  onAboutTaskbarClick: () => void;
  onProjectsTaskbarClick: () => void;
  onResumeTaskbarClick: () => void;
  onContactTaskbarClick: () => void;
  onProjectDetailsTaskbarClick: () => void;
  onTerminalTaskbarClick: () => void;
};

export default function Taskbar({
  startMenuOpen,
  soundMuted,

  welcomeOpen,
  welcomeMinimized,

  aboutOpen,
  aboutMinimized,

  projectsOpen,
  projectsMinimized,

  resumeOpen,
  resumeMinimized,

  contactOpen,
  contactMinimized,

  projectDetailsOpen,
  projectDetailsMinimized,
  selectedProjectTitle,

  terminalOpen,
  terminalMinimized,

  activeWindow,

  onToggleStartMenu,
  onToggleSound,
  onShowDesktop,
  onOpenWelcome,
  onOpenTerminal,

  onWelcomeTaskbarClick,
  onAboutTaskbarClick,
  onProjectsTaskbarClick,
  onResumeTaskbarClick,
  onContactTaskbarClick,
  onProjectDetailsTaskbarClick,
  onTerminalTaskbarClick,
}: TaskbarProps) {
  return (
    <footer className="taskbar">
      <button
        className={`start-button ${startMenuOpen ? "start-button-open" : ""}`}
        type="button"
        aria-expanded={startMenuOpen}
        aria-label="Open Start menu"
        onClick={onToggleStartMenu}
      >
        <span className="start-symbol" aria-hidden="true">
          <XpIcon name="start-flag" size={18} />
        </span>

        <span>start</span>
      </button>

      <div className="quick-launch">
        <button
          type="button"
          aria-label="Show desktop"
          title="Show Desktop"
          onClick={onShowDesktop}
        >
          <XpIcon name="desktop" size={18} />
        </button>

        <button
          type="button"
          aria-label="Open Kabir's Portfolio"
          title="Kabir's Portfolio"
          onClick={onOpenWelcome}
        >
          <XpIcon name="globe" size={18} />
        </button>

        <button
          type="button"
          aria-label="Open Command Prompt"
          title="Command Prompt (cmd.exe)"
          onClick={onOpenTerminal}
        >
          <XpIcon name="terminal" size={18} />
        </button>
      </div>

      {welcomeOpen && (
        <button
          className={`active-task ${
            activeWindow === "welcome" && !welcomeMinimized
              ? "selected-task"
              : ""
          }`}
          type="button"
          aria-label="Kabir's Portfolio window"
          title="Kabir's Portfolio"
          onClick={onWelcomeTaskbarClick}
        >
          <span className="task-icon" aria-hidden="true">
            <XpIcon name="computer" size={16} />
          </span>
          <span className="task-label">Kabir&apos;s Portfolio</span>
        </button>
      )}

      {aboutOpen && (
        <button
          className={`active-task ${
            activeWindow === "about" && !aboutMinimized ? "selected-task" : ""
          }`}
          type="button"
          aria-label="About Me window"
          title="About Me"
          onClick={onAboutTaskbarClick}
        >
          <span className="task-icon" aria-hidden="true">
            <XpIcon name="user" size={16} />
          </span>
          <span className="task-label">About Me</span>
        </button>
      )}

      {projectsOpen && (
        <button
          className={`active-task ${
            activeWindow === "projects" && !projectsMinimized
              ? "selected-task"
              : ""
          }`}
          type="button"
          aria-label="My Projects window"
          title="My Projects"
          onClick={onProjectsTaskbarClick}
        >
          <span className="task-icon" aria-hidden="true">
            <XpIcon name="folder" size={16} />
          </span>
          <span className="task-label">My Projects</span>
        </button>
      )}

      {resumeOpen && (
        <button
          className={`active-task ${
            activeWindow === "resume" && !resumeMinimized ? "selected-task" : ""
          }`}
          type="button"
          aria-label="Resume window"
          title="Resume"
          onClick={onResumeTaskbarClick}
        >
          <span className="task-icon" aria-hidden="true">
            <XpIcon name="resume" size={16} />
          </span>
          <span className="task-label">Resume</span>
        </button>
      )}

      {contactOpen && (
        <button
          className={`active-task ${
            activeWindow === "contact" && !contactMinimized
              ? "selected-task"
              : ""
          }`}
          type="button"
          aria-label="Contact Me window"
          title="Contact Me"
          onClick={onContactTaskbarClick}
        >
          <span className="task-icon" aria-hidden="true">
            <XpIcon name="mail" size={16} />
          </span>
          <span className="task-label">Contact Me</span>
        </button>
      )}

      {projectDetailsOpen && (
        <button
          className={`active-task ${
            activeWindow === "projectDetails" && !projectDetailsMinimized
              ? "selected-task"
              : ""
          }`}
          type="button"
          aria-label={`${selectedProjectTitle} window`}
          title={selectedProjectTitle}
          onClick={onProjectDetailsTaskbarClick}
        >
          <span className="task-icon" aria-hidden="true">
            <XpIcon name="folder" size={16} />
          </span>
          <span className="task-label">{selectedProjectTitle}</span>
        </button>
      )}

      {terminalOpen && (
        <button
          className={`active-task ${
            activeWindow === "terminal" && !terminalMinimized
              ? "selected-task"
              : ""
          }`}
          type="button"
          aria-label="Command Prompt window"
          title="Command Prompt"
          onClick={onTerminalTaskbarClick}
        >
          <span className="task-icon" aria-hidden="true">
            <XpIcon name="terminal" size={16} />
          </span>
          <span className="task-label">Command Prompt</span>
        </button>
      )}

      <TaskbarClock soundMuted={soundMuted} onToggleSound={onToggleSound} />
    </footer>
  );
}
