"use client";

import { useState } from "react";
import type { FormEvent, PointerEvent as ReactPointerEvent } from "react";
import type { ProfileData } from "@/data/profile";
import type { WindowPosition } from "@/types/window";
import XpIcon from "@/components/XpIcons";

type ContactWindowProps = {
  profile: ProfileData;
  isActive: boolean;
  isMaximized: boolean;
  zIndex?: number;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onOpenProjects: () => void;
  position: WindowPosition | null;
  onTitleBarPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
};

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactWindow({
  profile,
  isActive,
  isMaximized,
  zIndex,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onOpenProjects,
  position,
  onTitleBarPointerDown,
}: ContactWindowProps) {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [statusMessage, setStatusMessage] = useState("");
  const [emailCopied, setEmailCopied] = useState(false);

  function handleInputChange(field: keyof ContactFormData, value: string) {
    setFormData((currentData) => ({
      ...currentData,
      [field]: value,
    }));

    setStatusMessage("");
  }

  async function copyEmailAddress() {
    if (!profile.email) return;

    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      setStatusMessage(`Copied ${profile.email} to clipboard.`);
      window.setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      setStatusMessage(`Email address: ${profile.email}`);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!profile.email) {
      setStatusMessage(
        "Direct email is currently unavailable. Please reach out via LinkedIn or GitHub.",
      );
      return;
    }

    const emailSubject = encodeURIComponent(
      formData.subject.trim() || `Portfolio enquiry from ${formData.name}`,
    );

    const emailBody = encodeURIComponent(
      `Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}`,
    );

    setStatusMessage(
      `Opening your email app addressed to ${profile.email} (or use Copy Email if you don't have a mail app configured).`,
    );

    window.location.href =
      `mailto:${profile.email}` +
      `?subject=${emailSubject}` +
      `&body=${emailBody}`;
  }

  function clearForm() {
    setFormData(initialFormData);
    setStatusMessage("");
  }

  return (
    <section
      className={`xp-window contact-window ${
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
            <XpIcon name="mail" size={17} />
          </span>
          Contact Me - {profile.name}
        </div>

        <div className="window-controls">
          <button
            type="button"
            aria-label="Minimize Contact Me window"
            onClick={onMinimize}
          >
            _
          </button>

          <button
            type="button"
            aria-label={
              isMaximized
                ? "Restore Contact Me window"
                : "Maximize Contact Me window"
            }
            onClick={onMaximize}
          >
            {isMaximized ? "❐" : "□"}
          </button>

          <button
            type="button"
            className="close-button"
            aria-label="Close Contact Me window"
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

      <div className="contact-toolbar">
        <button type="button" onClick={onClose}>
          ← Desktop
        </button>
        <button type="button" onClick={onOpenProjects}>
          Projects →
        </button>
        <button type="button" onClick={copyEmailAddress}>
          <XpIcon name="mail" size={14} />{" "}
          {emailCopied ? "Copied!" : "Copy Email"}
        </button>
        <button type="button" onClick={onOpenProjects}>
          <XpIcon name="folder" size={14} /> Folders
        </button>
      </div>

      <div className="address-bar">
        <span>Address</span>

        <div className="address-input">
          <XpIcon name="mail" size={14} />
          C:\Kabir\Portfolio\Contact Me
        </div>

        <button type="button" onClick={clearForm}>
          Reset
        </button>
      </div>

      <div className="contact-content">
        <aside className="contact-sidebar">
          <div className="contact-sidebar-box">
            <h3>Contact Information</h3>

            <div className="contact-detail">
              <XpIcon name="mail" size={18} />

              <div>
                <strong>Email</strong>

                {profile.email ? (
                  <div className="contact-email-stack">
                    <a
                      className="contact-profile-link"
                      href={`mailto:${profile.email}`}
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      className="contact-copy-chip"
                      onClick={copyEmailAddress}
                    >
                      {emailCopied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                ) : (
                  <p>Not configured</p>
                )}
              </div>
            </div>

            <div className="contact-detail">
              <XpIcon name="code" size={18} />

              <div>
                <strong>GitHub</strong>

                <a
                  className="contact-profile-link"
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/{profile.githubUsername} ↗
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <XpIcon name="link" size={18} />

              <div>
                <strong>LinkedIn</strong>

                {profile.linkedInUrl ? (
                  <a
                    className="contact-profile-link"
                    href={profile.linkedInUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Connect on LinkedIn ↗
                  </a>
                ) : (
                  <p>Not configured</p>
                )}
              </div>
            </div>

            <div className="contact-detail">
              <XpIcon name="location" size={18} />

              <div>
                <strong>Location</strong>
                <p>{profile.location}</p>
              </div>
            </div>
          </div>

          <div className="contact-sidebar-box">
            <h3>Availability</h3>

            <div className="availability-status">
              <span className="availability-dot" />
              Available for opportunities
            </div>

            <p className="availability-description">{profile.availability}</p>
          </div>

          <div className="contact-tip">
            Use the form to compose an email directly, or click{" "}
            <strong>Copy Email</strong> to message me from webmail (Gmail /
            Outlook).
          </div>
        </aside>

        <main className="contact-main">
          <header className="contact-heading">
            <p>Send a message</p>

            <h1>Let&apos;s get in touch</h1>

            <p>
              Have an opportunity, project idea, or question? Fill in the form
              below or copy my email directly.
            </p>
          </header>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-form-group">
                <label htmlFor="contact-name">
                  Your name <span>*</span>
                </label>

                <input
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={(event) =>
                    handleInputChange("name", event.target.value)
                  }
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-email">
                  Your email <span>*</span>
                </label>

                <input
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={(event) =>
                    handleInputChange("email", event.target.value)
                  }
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-subject">Subject</label>

              <input
                id="contact-subject"
                type="text"
                value={formData.subject}
                onChange={(event) =>
                  handleInputChange("subject", event.target.value)
                }
                placeholder="Reason for contacting me"
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-message">
                Message <span>*</span>
              </label>

              <textarea
                id="contact-message"
                value={formData.message}
                onChange={(event) =>
                  handleInputChange("message", event.target.value)
                }
                placeholder="Write your message here..."
                rows={7}
                required
              />
            </div>

            <div className="contact-form-actions">
              <button type="submit" className="xp-button">
                Send via Email App
              </button>

              <button
                type="button"
                className="xp-button"
                onClick={copyEmailAddress}
              >
                {emailCopied ? "Email Copied!" : "Copy Email"}
              </button>

              <button type="button" className="xp-button" onClick={clearForm}>
                Clear Form
              </button>
            </div>

            {statusMessage && (
              <div className="contact-status-message" role="status">
                <XpIcon name="info" size={16} />
                <span>{statusMessage}</span>
              </div>
            )}
          </form>
        </main>
      </div>

      <footer className="window-status-bar">
        <span>{profile.email || "Contact form and professional links"}</span>
        <span>Ready</span>
      </footer>
    </section>
  );
}
