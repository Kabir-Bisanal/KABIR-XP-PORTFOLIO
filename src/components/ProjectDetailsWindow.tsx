"use client";

import { useRef } from "react";
import type { PortfolioProject } from "@/data/projects";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { WindowPosition } from "@/types/window";
import XpIcon, { type XpIconName } from "@/components/XpIcons";

type ProjectDetailsWindowProps = {
  project: PortfolioProject;
  isActive: boolean;
  isMaximized: boolean;
  zIndex?: number;
  onFocus: () => void;
  onClose: () => void;
  onBackToProjects: () => void;
  onOpenSearch: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  position: WindowPosition | null;
  onTitleBarPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
};

function getProjectIconName(projectId: string): XpIconName {
  if (projectId === "smartstock") return "smartstock";
  if (projectId === "topicora") return "topicora";
  return "computer";
}

export default function ProjectDetailsWindow({
  project,
  isActive,
  isMaximized,
  zIndex,
  onFocus,
  onClose,
  onBackToProjects,
  onOpenSearch,
  onMinimize,
  onMaximize,
  position,
  onTitleBarPointerDown,
}: ProjectDetailsWindowProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const iconName = getProjectIconName(project.id);

  function scrollToTop() {
    contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section
      className={`xp-window project-details-window ${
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
            <XpIcon name={iconName} size={17} />
          </span>
          {project.title}
        </div>

        <div className="window-controls">
          <button
            type="button"
            aria-label="Minimize project window"
            onClick={onMinimize}
          >
            _
          </button>

          <button
            type="button"
            aria-label={
              isMaximized ? "Restore project window" : "Maximize project window"
            }
            onClick={onMaximize}
          >
            {isMaximized ? "❐" : "□"}
          </button>

          <button
            type="button"
            className="close-button"
            aria-label="Close project window"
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
        <span>Favorites</span>
        <span>Help</span>
      </div>

      <div className="project-details-toolbar">
        <button type="button" onClick={onBackToProjects}>
          ← Back to Projects
        </button>

        <button type="button" onClick={onOpenSearch}>
          <XpIcon name="search" size={14} /> Search
        </button>

        <button type="button" onClick={onBackToProjects}>
          <XpIcon name="folder" size={14} /> Folders
        </button>
      </div>

      <div className="address-bar">
        <span>Address</span>

        <div className="address-input">
          <XpIcon name={iconName} size={14} />
          C:\Kabir\Portfolio\Projects\{project.title}
        </div>

        <button type="button" onClick={scrollToTop}>
          Go
        </button>
      </div>

      <div ref={contentRef} className="project-details-content">
        <aside className="project-details-sidebar">
          <div className="project-details-folder" aria-hidden="true">
            <XpIcon name={iconName} size={64} />
          </div>

          <h2>{project.title}</h2>

          <div className="project-status-box">
            <h3>Project Status</h3>

            <p>{project.status}</p>
          </div>

          <div className="project-status-box">
            <h3>Technologies</h3>

            <div className="project-sidebar-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>

          <div className="project-status-box">
            <h3>Project Links</h3>

            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                View GitHub Repository ↗
              </a>
            ) : (
              <p>Repository not publicly available yet.</p>
            )}

            {project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noreferrer">
                Open Live Demo ↗
              </a>
            ) : (
              <p>Public demo not available yet.</p>
            )}
          </div>
        </aside>

        <article className="project-details-main">
          <header className="project-details-heading">
            <p>Project Case Study • {project.category}</p>

            <h1>{project.title}</h1>

            <p>{project.description}</p>
          </header>

          {project.problem && (
            <section className="project-details-section">
              <h2>Problem / Goal</h2>

              <p>{project.problem}</p>
            </section>
          )}

          <section className="project-details-section">
            <h2>What I Built</h2>

            <p>{project.overview}</p>
          </section>

          {project.technicalDecisions &&
            project.technicalDecisions.length > 0 && (
              <section className="project-details-section">
                <h2>Technical Decisions</h2>

                <ul>
                  {project.technicalDecisions.map((decision) => (
                    <li key={decision}>{decision}</li>
                  ))}
                </ul>
              </section>
            )}

          <section className="project-details-section">
            <h2>Key Features</h2>

            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>

          {project.results && project.results.length > 0 && (
            <section className="project-details-section project-results-section">
              <h2>Results &amp; Proof</h2>

              <div className="project-results-grid">
                {project.results.map((result) => (
                  <div className="project-result-card" key={result}>
                    <span aria-hidden="true">✓</span>

                    <p>{result}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="project-details-section">
            <h2>My Contribution</h2>

            <p>{project.contribution}</p>
          </section>

          <section className="project-details-section">
            <h2>Engineering Challenges</h2>

            <ul>
              {project.challenges.map((challenge) => (
                <li key={challenge}>{challenge}</li>
              ))}
            </ul>
          </section>

          <section className="project-details-section">
            <h2>What I Learned</h2>

            <ul>
              {project.lessons.map((lesson) => (
                <li key={lesson}>{lesson}</li>
              ))}
            </ul>
          </section>

          <div className="project-details-actions">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="xp-button project-action-link"
              >
                View on GitHub ↗
              </a>
            ) : (
              <button type="button" className="xp-button" disabled>
                Repository Not Public Yet
              </button>
            )}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="xp-button project-action-link"
              >
                Open Live Demo ↗
              </a>
            ) : (
              <button type="button" className="xp-button" disabled>
                Public Demo Not Available
              </button>
            )}
          </div>
        </article>
      </div>

      <footer className="window-status-bar">
        <span>{project.title}</span>

        <span>{project.status}</span>
      </footer>
    </section>
  );
}
