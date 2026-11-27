"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { PortfolioProject } from "@/data/projects";
import type { WindowPosition } from "@/types/window";
import XpIcon, { type XpIconName } from "@/components/XpIcons";

type ProjectsWindowProps = {
  projects: PortfolioProject[];
  githubUrl: string;
  isActive: boolean;
  isMaximized: boolean;
  zIndex?: number;
  position: WindowPosition | null;
  canForwardToProject: boolean;
  searchOpen: boolean;
  onSetSearchOpen: (open: boolean) => void;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onOpenProject: (project: PortfolioProject) => void;
  onForwardToProject: () => void;
  onOpenTerminal: () => void;
  onTitleBarPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
};

type CategoryFilter = "All" | "Data / ML" | "Full-Stack" | "Frontend";

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Data / ML",
  "Full-Stack",
  "Frontend",
];

function getProjectIconName(projectId: string): XpIconName {
  if (projectId === "smartstock") return "smartstock";
  if (projectId === "topicora") return "topicora";
  return "computer";
}

export default function ProjectsWindow({
  projects,
  githubUrl,
  isActive,
  isMaximized,
  zIndex,
  position,
  canForwardToProject,
  searchOpen,
  onSetSearchOpen,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onOpenProject,
  onForwardToProject,
  onOpenTerminal,
  onTitleBarPointerDown,
}: ProjectsWindowProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeCategory === "All" || project.category === activeCategory;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.category.toLowerCase().includes(normalizedQuery) ||
      project.technologies.some((tech) =>
        tech.toLowerCase().includes(normalizedQuery),
      )
    );
  });

  function resetFilters() {
    setSearchQuery("");
    setActiveCategory("All");
  }

  function handleBack() {
    if (searchQuery || activeCategory !== "All" || searchOpen) {
      resetFilters();
      onSetSearchOpen(false);
      return;
    }

    onClose();
  }

  function toggleSearch() {
    onSetSearchOpen(!searchOpen);
  }

  return (
    <section
      className={`xp-window projects-window ${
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
            <XpIcon name="folder" size={17} />
          </span>
          My Projects
        </div>

        <div className="window-controls">
          <button
            type="button"
            aria-label="Minimize Projects window"
            onClick={onMinimize}
          >
            _
          </button>

          <button
            type="button"
            aria-label={
              isMaximized
                ? "Restore Projects window"
                : "Maximize Projects window"
            }
            onClick={onMaximize}
          >
            {isMaximized ? "❐" : "□"}
          </button>

          <button
            type="button"
            className="close-button"
            aria-label="Close Projects window"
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

      <div className="projects-toolbar">
        <button type="button" onClick={handleBack}>
          ← Back
        </button>
        <button
          type="button"
          disabled={!canForwardToProject}
          onClick={onForwardToProject}
        >
          → Forward
        </button>
        <button
          type="button"
          className={searchOpen ? "toolbar-button-active" : ""}
          onClick={toggleSearch}
        >
          <XpIcon name="search" size={14} /> Search
        </button>
        <button type="button" onClick={resetFilters}>
          <XpIcon name="folder" size={14} /> All Folders
        </button>
      </div>

      <div className="address-bar">
        <span>Address</span>

        <div className="address-input">
          <XpIcon name="folder" size={14} />
          C:\Kabir\Portfolio\Projects
          {activeCategory !== "All" ? `\\${activeCategory}` : ""}
        </div>

        <button type="button" onClick={resetFilters}>
          Go
        </button>
      </div>

      {searchOpen && (
        <div className="projects-search-bar">
          <label htmlFor="projects-search-input">Filter:</label>
          <input
            ref={searchInputRef}
            id="projects-search-input"
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search by project or tech (e.g. Python, Next.js, PostgreSQL)..."
          />
          {searchQuery && (
            <button
              type="button"
              className="xp-button-small"
              onClick={() => setSearchQuery("")}
            >
              Clear
            </button>
          )}
        </div>
      )}

      <div className="projects-content">
        <aside className="projects-sidebar">
          <div className="sidebar-section">
            <h3>Project Tasks</h3>

            <button type="button" onClick={resetFilters}>
              View all projects ({projects.length})
            </button>

            <button type="button" onClick={toggleSearch}>
              Search by technology
            </button>

            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="sidebar-link"
            >
              View GitHub profile ↗
            </a>

            <button type="button" onClick={onOpenTerminal}>
              Open Command Prompt
            </button>
          </div>

          <div className="sidebar-section">
            <h3>Filter Category</h3>
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category ? "sidebar-item-active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="sidebar-section">
            <h3>Details</h3>

            <p>
              Select any folder to inspect architecture decisions, metrics, live
              demos, and repositories.
            </p>
          </div>
        </aside>

        <div className="projects-main">
          <div className="projects-main-header">
            <h2>Files Stored in My Projects</h2>

            <div className="projects-category-pills">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`category-pill ${
                    activeCategory === category ? "category-pill-active" : ""
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="projects-empty-state">
              <p>No projects match &ldquo;{searchQuery}&rdquo;.</p>
              <button
                type="button"
                className="xp-button"
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="project-grid">
              {filteredProjects.map((project) => (
                <article className="project-card" key={project.id}>
                  <div className="project-folder-icon" aria-hidden="true">
                    <XpIcon name={getProjectIconName(project.id)} size={46} />
                  </div>

                  <div className="project-information">
                    <div className="project-card-header">
                      <h3>{project.title}</h3>
                      <span className="project-status-pill">
                        {project.status}
                      </span>
                    </div>

                    <p>{project.description}</p>

                    <div className="project-technologies">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    <div className="project-card-actions">
                      <button
                        type="button"
                        className="project-open-button"
                        onClick={() => onOpenProject(project)}
                      >
                        Open Case Study
                      </button>

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-quick-link"
                        >
                          Live Demo ↗
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-quick-link"
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      <footer className="window-status-bar">
        <span>
          {filteredProjects.length} of {projects.length} project folders
        </span>
        <span>Ready</span>
      </footer>
    </section>
  );
}
