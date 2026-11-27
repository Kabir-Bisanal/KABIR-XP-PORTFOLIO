"use client";

import Image from "next/image";
import type { ProfileData } from "@/data/profile";
import XpIcon from "@/components/XpIcons";

type StartMenuProps = {
  profile: ProfileData;
  isOpen: boolean;
  onClose: () => void;
  onOpenWelcome: () => void;
  onOpenAbout: () => void;
  onOpenProjects: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
  onOpenTerminal: () => void;
  onReplayBoot: () => void;
};

export default function StartMenu({
  profile,
  isOpen,
  onClose,
  onOpenWelcome,
  onOpenAbout,
  onOpenProjects,
  onOpenResume,
  onOpenContact,
  onOpenTerminal,
  onReplayBoot,
}: StartMenuProps) {
  if (!isOpen) {
    return null;
  }

  function runAction(action: () => void) {
    action();
    onClose();
  }

  return (
    <section className="start-menu" aria-label="Portfolio Start menu">
      <header className="start-menu-header">
        <div className="start-menu-avatar">
          <Image
            src="/images/profile-kabir.jpeg"
            alt={`${profile.name} profile picture`}
            width={49}
            height={49}
            className="start-menu-avatar-image"
          />
        </div>
        <div>
          <h2>{profile.name}</h2>
          <p>{profile.professionalTitle}</p>
        </div>
      </header>

      <div className="start-menu-body">
        <div className="start-menu-left">
          <button
            type="button"
            className="start-menu-item featured-start-item"
            onClick={() => runAction(onOpenWelcome)}
          >
            <span className="start-menu-icon">
              <XpIcon name="computer" size={28} />
            </span>

            <span>
              <strong>Kabir&apos;s Portfolio</strong>
              <small>Return to the welcome page</small>
            </span>
          </button>

          <button
            type="button"
            className="start-menu-item"
            onClick={() => runAction(onOpenAbout)}
          >
            <span className="start-menu-icon">
              <XpIcon name="user" size={28} />
            </span>

            <span>
              <strong>About Me</strong>
              <small>Profile, internship and education</small>
            </span>
          </button>

          <button
            type="button"
            className="start-menu-item"
            onClick={() => runAction(onOpenProjects)}
          >
            <span className="start-menu-icon">
              <XpIcon name="folder" size={28} />
            </span>

            <span>
              <strong>My Projects</strong>
              <small>View SmartStock, Topicora &amp; more</small>
            </span>
          </button>

          <button
            type="button"
            className="start-menu-item"
            onClick={() => runAction(onOpenResume)}
          >
            <span className="start-menu-icon">
              <XpIcon name="resume" size={28} />
            </span>

            <span>
              <strong>Resume</strong>
              <small>View or download PDF resume</small>
            </span>
          </button>

          <button
            type="button"
            className="start-menu-item"
            onClick={() => runAction(onOpenContact)}
          >
            <span className="start-menu-icon">
              <XpIcon name="mail" size={28} />
            </span>

            <span>
              <strong>Contact Me</strong>
              <small>Email, LinkedIn &amp; direct message</small>
            </span>
          </button>

          <button
            type="button"
            className="start-menu-item"
            onClick={() => runAction(onOpenTerminal)}
          >
            <span className="start-menu-icon">
              <XpIcon name="terminal" size={28} />
            </span>

            <span>
              <strong>Command Prompt</strong>
              <small>Interactive portfolio CLI (cmd.exe)</small>
            </span>
          </button>

          <div className="start-menu-divider" />

          <button
            type="button"
            className="all-programs"
            onClick={() => runAction(onOpenProjects)}
          >
            <span>All Projects</span>
            <span aria-hidden="true">▶</span>
          </button>
        </div>

        <div className="start-menu-right">
          <button
            type="button"
            className="start-menu-system-item"
            onClick={() => runAction(onOpenAbout)}
          >
            <XpIcon name="user" size={20} />
            <strong>My Profile</strong>
          </button>

          <button
            type="button"
            className="start-menu-system-item"
            onClick={() => runAction(onOpenProjects)}
          >
            <XpIcon name="folder" size={20} />
            <strong>My Projects</strong>
          </button>

          <button
            type="button"
            className="start-menu-system-item"
            onClick={() => runAction(onOpenResume)}
          >
            <XpIcon name="resume" size={20} />
            <strong>My Resume</strong>
          </button>

          <div className="start-menu-right-divider" />

          <div className="start-menu-system-information">
            <XpIcon name="skills" size={20} />
            <span>
              <strong>Technical Skills</strong>
              <small>Python, SQL, C#, TypeScript, Next.js &amp; ML</small>
            </span>
          </div>

          <div className="start-menu-system-information">
            <XpIcon name="graduation" size={20} />
            <span>
              <strong>Education</strong>
              <small>{profile.branch}</small>
            </span>
          </div>

          <div className="start-menu-right-divider" />

          <button
            type="button"
            className="start-menu-system-item"
            onClick={() => runAction(onOpenContact)}
          >
            <XpIcon name="help" size={20} />
            <strong>Help and Contact</strong>
          </button>
        </div>
      </div>

      <footer className="start-menu-footer">
        <button
          type="button"
          className="start-footer-action"
          onClick={() => runAction(onReplayBoot)}
        >
          <XpIcon name="power" size={16} />
          Replay Welcome
        </button>

        <button type="button" onClick={onClose}>
          Close Menu
        </button>
      </footer>
    </section>
  );
}
