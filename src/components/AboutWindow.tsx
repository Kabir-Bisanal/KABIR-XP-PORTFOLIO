"use client";
import Image from "next/image";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { ProfileData } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import type { WindowPosition } from "@/types/window";
import XpIcon from "@/components/XpIcons";

type AboutWindowProps = {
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
  onOpenSearch: () => void;
  onTitleBarPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
};

export default function AboutWindow({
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
  onOpenSearch,
  onTitleBarPointerDown,
}: AboutWindowProps) {
  return (
    <section
      className={`xp-window about-window ${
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
            <XpIcon name="user" size={17} />
          </span>
          About Me - {profile.name}
        </div>

        <div className="window-controls">
          <button
            type="button"
            aria-label="Minimize About Me window"
            onClick={onMinimize}
          >
            _
          </button>

          <button
            type="button"
            aria-label={
              isMaximized
                ? "Restore About Me window"
                : "Maximize About Me window"
            }
            onClick={onMaximize}
          >
            {isMaximized ? "❐" : "□"}
          </button>

          <button
            type="button"
            className="close-button"
            aria-label="Close About Me window"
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

      <div className="about-toolbar">
        <button type="button" onClick={onClose}>
          ← Desktop
        </button>
        <button type="button" onClick={onOpenResume}>
          Resume →
        </button>
        <button type="button" onClick={onOpenSearch}>
          <XpIcon name="search" size={14} /> Search
        </button>
        <button type="button" onClick={onOpenProjects}>
          <XpIcon name="folder" size={14} /> Projects
        </button>
      </div>

      <div className="address-bar">
        <span>Address</span>

        <div className="address-input">
          <XpIcon name="user" size={14} />
          C:\Kabir\Portfolio\About Me
        </div>

        <button type="button" onClick={onOpenProjects}>
          Go
        </button>
      </div>

      <div className="about-content">
        <aside className="about-sidebar">
          <div className="about-profile-picture">
            <Image
              src="/images/profile-kabir.jpeg"
              alt={`${profile.name} profile picture`}
              width={125}
              height={140}
              className="about-profile-image"
            />
          </div>
          <h2>{profile.name}</h2>

          <p className="about-role">{profile.professionalTitle}</p>

          <div className="about-sidebar-section">
            <h3>Profile Details</h3>

            <p>
              <strong>Location:</strong>
              <br />
              {profile.location}
            </p>

            <p>
              <strong>Education:</strong>
              <br />
              {profile.branch} ({profile.educationPeriod})
            </p>

            <p>
              <strong>University:</strong>
              <br />
              {profile.university}
            </p>
          </div>
        </aside>

        <div className="about-main">
          <section className="about-introduction">
            <p className="about-small-heading">Welcome to my profile</p>

            <h1>Hello, I&apos;m Kabir.</h1>

            <p>{profile.shortIntroduction}</p>

            <p>
              I enjoy learning how software works end-to-end by building
              practical systems—from time-series forecasting pipelines and
              PostgreSQL/Supabase backends to full-stack web apps with React,
              Next.js, and ASP.NET MVC.
            </p>

            <p>
              During my internship at {profile.internship.company} (
              {profile.internship.period}), I built full-stack web modules in
              ASP.NET MVC and C#, wrote relational SQL queries, collaborated via
              Git and GitHub, and worked on client CRM workflow specifications.
            </p>
          </section>

          <section className="about-section">
            <h2>Education &amp; Certification</h2>

            <div className="about-information-card">
              <span className="about-card-icon" aria-hidden="true">
                <XpIcon name="graduation" size={34} />
              </span>

              <div>
                <h3>
                  {profile.degree} — {profile.educationPeriod}
                </h3>

                <p>
                  {profile.branch}
                  <br />
                  {profile.college}, {profile.location}
                  <br />
                  {profile.university}
                </p>

                <p className="about-certification-line">
                  <strong>Certification:</strong> {profile.certification.title}{" "}
                  — {profile.certification.details}
                </p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Areas of Interest</h2>

            <div className="about-interest-grid">
              <div className="about-interest">
                <XpIcon name="code" size={24} />

                <div>
                  <h3>Full-Stack Development</h3>
                  <p>
                    Building responsive, role-aware web applications with
                    Next.js, React, TypeScript, and ASP.NET MVC.
                  </p>
                </div>
              </div>

              <div className="about-interest">
                <XpIcon name="smartstock" size={24} />

                <div>
                  <h3>Data Science &amp; ML</h3>
                  <p>
                    Time-series forecasting, feature engineering, and predictive
                    modeling with Python, scikit-learn, and XGBoost.
                  </p>
                </div>
              </div>

              <div className="about-interest">
                <XpIcon name="database" size={24} />

                <div>
                  <h3>Databases &amp; Security</h3>
                  <p>
                    Designing PostgreSQL schemas, SQL queries, and Row-Level
                    Security policies.
                  </p>
                </div>
              </div>

              <div className="about-interest">
                <XpIcon name="terminal" size={24} />

                <div>
                  <h3>Testing &amp; DevOps</h3>
                  <p>
                    Automated testing with Vitest and Playwright, Docker
                    containers, and GitHub Actions CI.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Technical Skills</h2>

            <div className="about-skill-groups">
              {skillCategories.map((group) => (
                <div className="about-skill-group" key={group.category}>
                  <h3>{group.category}</h3>
                  <div className="about-skills">
                    {group.items.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="about-section about-objective">
            <h2>Career Objective</h2>

            <p>
              My goal is to contribute as a software developer across full-stack
              engineering and data/ML systems, delivering reliable, tested
              software while continuing to grow in production engineering teams.
            </p>
          </section>
        </div>
      </div>

      <footer className="window-status-bar">
        <span>Professional profile information</span>
        <span>Ready</span>
      </footer>
    </section>
  );
}
