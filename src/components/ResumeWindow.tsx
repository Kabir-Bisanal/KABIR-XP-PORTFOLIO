"use client";

import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { ProfileData } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import type { PortfolioProject } from "@/data/projects";
import type { WindowPosition } from "@/types/window";
import XpIcon, { type XpIconName } from "@/components/XpIcons";

type ResumeWindowProps = {
  projects: PortfolioProject[];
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
  onTitleBarPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
};

const resumeFilePath = "/resume/Kabir-Bisanal-Resume-Updated.pdf";

const RESUME_SECTIONS: {
  id: string;
  label: string;
  icon: XpIconName;
}[] = [
  { id: "resume-summary", label: "Professional Summary", icon: "user" },
  { id: "resume-experience", label: "Experience", icon: "skills" },
  { id: "resume-education", label: "Education & Certs", icon: "graduation" },
  { id: "resume-skills", label: "Technical Skills", icon: "code" },
  { id: "resume-projects", label: "Projects", icon: "folder" },
];

export default function ResumeWindow({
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
  onOpenProjects,
  onTitleBarPointerDown,
}: ResumeWindowProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  function scrollToSection(sectionId: string) {
    const container = contentRef.current;
    if (!container) return;
    const section = container.querySelector<HTMLElement>(`#${sectionId}`);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section
      className={`xp-window resume-window ${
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
            <XpIcon name="resume" size={17} />
          </span>
          {profile.name} - Resume
        </div>

        <div className="window-controls">
          <button
            type="button"
            aria-label="Minimize Resume window"
            onClick={onMinimize}
          >
            _
          </button>

          <button
            type="button"
            aria-label={
              isMaximized ? "Restore Resume window" : "Maximize Resume window"
            }
            onClick={onMaximize}
          >
            {isMaximized ? "❐" : "□"}
          </button>

          <button
            type="button"
            className="close-button"
            aria-label="Close Resume window"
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

      <div className="resume-toolbar">
        <button type="button" onClick={onClose}>
          ← Desktop
        </button>

        <button type="button" onClick={onOpenProjects}>
          Projects →
        </button>

        <a
          href={resumeFilePath}
          target="_blank"
          rel="noreferrer"
          className="resume-toolbar-link"
        >
          <XpIcon name="resume" size={14} /> Open PDF
        </a>

        <a
          href={resumeFilePath}
          download="Kabir-Bisanal-Resume-Updated.pdf"
          className="resume-toolbar-link"
        >
          <XpIcon name="folder" size={14} /> Download
        </a>
      </div>

      <div className="address-bar">
        <span>Address</span>

        <div className="address-input">
          <XpIcon name="resume" size={14} />
          C:\Kabir\Portfolio\Resume
        </div>

        <button type="button" onClick={() => scrollToSection("resume-summary")}>
          Go
        </button>
      </div>

      <div ref={contentRef} className="resume-content">
        <aside className="resume-sidebar">
          <div className="resume-sidebar-box">
            <h3>Resume Sections</h3>

            {RESUME_SECTIONS.map((section) => (
              <button
                key={section.id}
                type="button"
                className="resume-navigation-item"
                onClick={() => scrollToSection(section.id)}
              >
                <XpIcon name={section.icon} size={15} />
                {section.label}
              </button>
            ))}
          </div>

          <div className="resume-sidebar-box">
            <h3>Document Details</h3>

            <p>
              <strong>File:</strong>
              <br />
              Kabir-Bisanal-Resume-Updated.pdf
            </p>

            <p>
              <strong>Document type:</strong>
              <br />
              Professional Resume
            </p>

            <p>
              <strong>Status:</strong>
              <br />
              Available for opportunities
            </p>

            <div className="resume-sidebar-actions">
              <a href={resumeFilePath} target="_blank" rel="noreferrer">
                Open Resume PDF ↗
              </a>

              <a
                href={resumeFilePath}
                download="Kabir-Bisanal-Resume-Updated.pdf"
              >
                Download Resume PDF
              </a>
            </div>
          </div>

          <div className="resume-note">
            This résumé preview mirrors the downloadable PDF. Recruiters can
            open or save the PDF directly using the buttons above.
          </div>
        </aside>

        <article className="resume-document">
          <header className="resume-header">
            <div>
              <p className="resume-label">Professional Resume</p>

              <h1>{profile.name}</h1>

              <h2>{profile.professionalTitle}</h2>
            </div>

            <div className="resume-initials" aria-hidden="true">
              {profile.initials}
            </div>
          </header>

          <div className="resume-contact-row">
            <span>
              <XpIcon name="location" size={13} /> {profile.location}
            </span>

            {profile.email && (
              <a href={`mailto:${profile.email}`}>
                <XpIcon name="mail" size={13} /> {profile.email}
              </a>
            )}

            {profile.linkedInUrl && (
              <a href={profile.linkedInUrl} target="_blank" rel="noreferrer">
                <XpIcon name="link" size={13} /> LinkedIn ↗
              </a>
            )}

            {profile.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                <XpIcon name="code" size={13} /> github.com/
                {profile.githubUsername} ↗
              </a>
            )}
          </div>

          <div className="resume-document-actions">
            <a
              href={resumeFilePath}
              target="_blank"
              rel="noreferrer"
              className="xp-button resume-action-link"
            >
              Open PDF Resume ↗
            </a>

            <a
              href={resumeFilePath}
              download="Kabir-Bisanal-Resume-Updated.pdf"
              className="xp-button resume-action-link"
            >
              Download Resume
            </a>
          </div>

          <section id="resume-summary" className="resume-section">
            <h2>Professional Summary</h2>

            <p>{profile.shortIntroduction}</p>
          </section>

          <section id="resume-experience" className="resume-section">
            <h2>Experience</h2>

            <div className="resume-entry">
              <div className="resume-entry-heading">
                <div>
                  <h3>{profile.internship.role}</h3>

                  <h4>
                    {profile.internship.company} • {profile.internship.location}
                  </h4>
                </div>

                <span>{profile.internship.period}</span>
              </div>

              <ul>
                {profile.internship.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section id="resume-education" className="resume-section">
            <h2>Education &amp; Certifications</h2>

            <div className="resume-entry">
              <div className="resume-entry-heading">
                <div>
                  <h3>{profile.degree}</h3>

                  <h4>{profile.branch}</h4>
                </div>

                <span>{profile.educationPeriod}</span>
              </div>

              <p>
                {profile.college}, {profile.location}
                <br />
                {profile.university}
              </p>

              <p className="resume-extra-line">
                <strong>Certification:</strong> {profile.certification.title} (
                {profile.certification.details})
              </p>

              <p className="resume-extra-line">
                <strong>Relevant Coursework:</strong>{" "}
                {profile.coursework.join(", ")}
              </p>
            </div>
          </section>

          <section id="resume-skills" className="resume-section">
            <h2>Technical Skills</h2>

            <div className="resume-skill-groups">
              {skillCategories.map((group) => (
                <div className="resume-skill-group" key={group.category}>
                  <h3>{group.category}</h3>
                  <div className="resume-skills">
                    {group.items.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="resume-projects" className="resume-section">
            <h2>Projects</h2>

            {projects.slice(0, 3).map((project) => (
              <div className="resume-project" key={project.id}>
                <div className="resume-project-icon" aria-hidden="true">
                  <XpIcon
                    name={
                      project.id === "smartstock"
                        ? "smartstock"
                        : project.id === "topicora"
                          ? "topicora"
                          : "computer"
                    }
                    size={28}
                  />
                </div>

                <div>
                  <h3>{project.title}</h3>

                  <p>{project.description}</p>
                </div>
              </div>
            ))}
          </section>

          <section className="resume-section">
            <h2>Career Objective</h2>

            <p>
              To contribute as a software engineer across full-stack web
              applications and data/ML systems, delivering reliable, well-tested
              software in collaborative engineering teams.
            </p>
          </section>
        </article>
      </div>

      <footer className="window-status-bar">
        <span>Professional resume preview</span>
        <span>Ready</span>
      </footer>
    </section>
  );
}
