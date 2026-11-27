"use client";
import Image from "next/image";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { ProfileData } from "@/data/profile";
import type { WindowPosition } from "@/types/window";
import XpIcon from "@/components/XpIcons";

type WelcomeWindowProps = {
  profile: ProfileData;
  isActive: boolean;
  isMaximized: boolean;
  zIndex?: number;
  position: WindowPosition | null;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onOpenProjects: () => void;
  onOpenResume: () => void;
  onTitleBarPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
};

export default function WelcomeWindow({
  profile,
  isActive,
  isMaximized,
  zIndex,
  position,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onOpenProjects,
  onOpenResume,
  onTitleBarPointerDown,
}: WelcomeWindowProps) {
  return (
    <section
      className={`xp-window welcome-window ${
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
      onMouseDown={onFocus}
    >
      <header className="xp-title-bar" onPointerDown={onTitleBarPointerDown}>
        <div className="xp-title">
          <span className="title-icon" aria-hidden="true">
            <XpIcon name="computer" size={17} />
          </span>
          Welcome to Kabir&apos;s Portfolio
        </div>

        <div className="window-controls">
          <button
            type="button"
            aria-label="Minimize Welcome window"
            onClick={onMinimize}
          >
            _
          </button>

          <button
            type="button"
            aria-label={
              isMaximized ? "Restore Welcome window" : "Maximize Welcome window"
            }
            onClick={onMaximize}
          >
            {isMaximized ? "❐" : "□"}
          </button>

          <button
            type="button"
            className="close-button"
            aria-label="Close Welcome window"
            onClick={onClose}
          >
            ×
          </button>
        </div>
      </header>

      <div className="window-menu">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Help</span>
      </div>

      <div className="window-content">
        <div className="profile-picture-frame">
          <Image
            src="/images/profile-kabir.jpeg"
            alt={`${profile.name} profile picture`}
            width={145}
            height={170}
            className="profile-picture"
            priority
          />
        </div>

        <div className="welcome-information">
          <p className="welcome-label">Welcome To My Portfolio!</p>

          <h1>{profile.name}</h1>

          <h2>{profile.professionalTitle}</h2>

          <p>{profile.shortIntroduction}</p>

          <div className="welcome-highlights">
            {profile.highlights.map((highlight) => (
              <div className="welcome-highlight" key={highlight.title}>
                <strong>{highlight.title}</strong>
                <span>{highlight.detail}</span>
              </div>
            ))}
          </div>

          <div className="welcome-actions">
            <button
              type="button"
              className="xp-button"
              onClick={onOpenProjects}
            >
              View My Projects
            </button>

            <button type="button" className="xp-button" onClick={onOpenResume}>
              View Resume
            </button>
          </div>
        </div>
      </div>

      <footer className="window-status-bar">
        <span>7 desktop shortcuts • 6 portfolio windows</span>
        <span>Ready</span>
      </footer>
    </section>
  );
}
