"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
} from "react";

import WelcomeWindow from "@/components/WelcomeWindow";
import BootScreen from "@/components/BootScreen";
import ResumeWindow from "@/components/ResumeWindow";
import ContactWindow from "@/components/ContactWindow";
import AboutWindow from "@/components/AboutWindow";
import ProjectsWindow from "@/components/ProjectsWindow";
import StartMenu from "@/components/StartMenu";
import Taskbar from "@/components/Taskbar";
import ProjectDetailsWindow from "@/components/ProjectDetailsWindow";
import TerminalWindow, {
  type TerminalTarget,
} from "@/components/TerminalWindow";
import DesktopIcons, { type DesktopIconId } from "@/components/DesktopIcons";

import { projects, type PortfolioProject } from "@/data/projects";
import { profile } from "@/data/profile";
import type { WindowPosition, WindowSize } from "@/types/window";

type WindowName =
  | "welcome"
  | "about"
  | "projects"
  | "resume"
  | "contact"
  | "projectDetails"
  | "terminal";

type DesktopBootState = "hidden" | "entering" | "ready";

type WindowMetaState = {
  open: boolean;
  minimized: boolean;
  maximized: boolean;
  position: WindowPosition | null;
  size: WindowSize | null;
};

const MIN_VISIBLE_WINDOW_WIDTH = 120;
const TASKBAR_HEIGHT = 42;
const TITLE_BAR_HEIGHT = 34;
const RESIZE_BREAKPOINT = 900;
const MOBILE_DRAG_BREAKPOINT = 700;
const RESIZE_HANDLE_SIZE = 22;

const WINDOW_SELECTORS: Record<WindowName, string> = {
  welcome: ".welcome-window",
  about: ".about-window",
  projects: ".projects-window",
  resume: ".resume-window",
  contact: ".contact-window",
  projectDetails: ".project-details-window",
  terminal: ".terminal-window",
};

const MINIMUM_WINDOW_SIZES: Record<WindowName, WindowSize> = {
  welcome: { width: 440, height: 320 },
  about: { width: 560, height: 400 },
  projects: { width: 560, height: 400 },
  resume: { width: 600, height: 420 },
  contact: { width: 560, height: 420 },
  projectDetails: { width: 600, height: 420 },
  terminal: { width: 460, height: 300 },
};

function createInitialWindowState(open = false): WindowMetaState {
  return {
    open,
    minimized: false,
    maximized: false,
    position: null,
    size: null,
  };
}

const INITIAL_WINDOWS: Record<WindowName, WindowMetaState> = {
  welcome: createInitialWindowState(true),
  about: createInitialWindowState(false),
  projects: createInitialWindowState(false),
  resume: createInitialWindowState(false),
  contact: createInitialWindowState(false),
  projectDetails: createInitialWindowState(false),
  terminal: createInitialWindowState(false),
};

const INITIAL_WINDOW_ORDER: WindowName[] = [
  "about",
  "projects",
  "resume",
  "contact",
  "projectDetails",
  "terminal",
  "welcome",
];

function getWindowNameFromElement(
  windowElement: HTMLElement,
): WindowName | null {
  for (const [name, selector] of Object.entries(WINDOW_SELECTORS) as [
    WindowName,
    string,
  ][]) {
    if (windowElement.classList.contains(selector.slice(1))) {
      return name;
    }
  }

  return null;
}

/*
  Reapplies a manually resized size whenever React renders the window again,
  preserving custom sizes across minimize/restore cycles.
*/
function useApplyWindowSize(
  selector: string,
  size: WindowSize | null,
  isVisible: boolean,
) {
  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const windowElement = document.querySelector<HTMLElement>(selector);
    if (!windowElement) {
      return;
    }

    if (!size) {
      windowElement.classList.remove("user-resized-window");
      windowElement.style.removeProperty("width");
      windowElement.style.removeProperty("height");
      windowElement.style.removeProperty("max-height");
      return;
    }

    windowElement.classList.add("user-resized-window");
    windowElement.style.width = `${size.width}px`;
    windowElement.style.height = `${size.height}px`;
    windowElement.style.maxHeight = "none";
  });
}

export default function Home() {
  const [windows, setWindows] =
    useState<Record<WindowName, WindowMetaState>>(INITIAL_WINDOWS);
  const [windowOrder, setWindowOrder] =
    useState<WindowName[]>(INITIAL_WINDOW_ORDER);
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const [desktopBootState, setDesktopBootState] =
    useState<DesktopBootState>("hidden");
  const [replayCount, setReplayCount] = useState(0);
  const [soundMuted, setSoundMuted] = useState(false);

  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [selectedDesktopIcon, setSelectedDesktopIcon] =
    useState<DesktopIconId | null>(null);
  const [projectsSearchOpen, setProjectsSearchOpen] = useState(false);

  const activeWindow = windowOrder[windowOrder.length - 1];

  const getZIndex = useCallback(
    (name: WindowName) => {
      const index = windowOrder.indexOf(name);
      return 6 + (index === -1 ? 0 : index);
    },
    [windowOrder],
  );

  const bringToFront = useCallback((name: WindowName) => {
    setStartMenuOpen(false);
    setWindowOrder((prev) => {
      if (prev[prev.length - 1] === name) {
        return prev;
      }
      return [...prev.filter((item) => item !== name), name];
    });
  }, []);

  const startDesktopBoot = useCallback(() => {
    setDesktopBootState("entering");
  }, []);

  const finishDesktopBoot = useCallback(() => {
    setDesktopBootState("ready");
  }, []);

  function replayBootScreen() {
    setStartMenuOpen(false);
    try {
      sessionStorage.removeItem("xpBootPlayed");
    } catch {
      /* Ignore storage restrictions */
    }
    setDesktopBootState("hidden");
    setReplayCount((prev) => prev + 1);
  }

  useEffect(() => {
    function handleGlobalKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setStartMenuOpen(false);
        setSelectedDesktopIcon(null);
      }
    }

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  /* =========================================
     REAPPLY CUSTOM WINDOW SIZES
  ========================================= */

  useApplyWindowSize(
    WINDOW_SELECTORS.welcome,
    windows.welcome.size,
    windows.welcome.open && !windows.welcome.minimized,
  );
  useApplyWindowSize(
    WINDOW_SELECTORS.about,
    windows.about.size,
    windows.about.open && !windows.about.minimized,
  );
  useApplyWindowSize(
    WINDOW_SELECTORS.projects,
    windows.projects.size,
    windows.projects.open && !windows.projects.minimized,
  );
  useApplyWindowSize(
    WINDOW_SELECTORS.resume,
    windows.resume.size,
    windows.resume.open && !windows.resume.minimized,
  );
  useApplyWindowSize(
    WINDOW_SELECTORS.contact,
    windows.contact.size,
    windows.contact.open && !windows.contact.minimized,
  );
  useApplyWindowSize(
    WINDOW_SELECTORS.projectDetails,
    windows.projectDetails.size,
    selectedProject !== null && !windows.projectDetails.minimized,
  );
  useApplyWindowSize(
    WINDOW_SELECTORS.terminal,
    windows.terminal.size,
    windows.terminal.open && !windows.terminal.minimized,
  );

  /* =========================================
     SHARED WINDOW OPERATIONS
  ========================================= */

  function openWindow(name: WindowName) {
    setWindows((prev) => ({
      ...prev,
      [name]: {
        ...prev[name],
        open: true,
        minimized: false,
      },
    }));
    bringToFront(name);
  }

  function minimizeWindow(name: WindowName) {
    setWindows((prev) => ({
      ...prev,
      [name]: {
        ...prev[name],
        minimized: true,
      },
    }));

    setWindowOrder((prev) => {
      const remaining = prev.filter((item) => item !== name);
      return [name, ...remaining];
    });
  }

  function toggleMaximizeWindow(name: WindowName) {
    setWindows((prev) => ({
      ...prev,
      [name]: {
        ...prev[name],
        minimized: false,
        maximized: !prev[name].maximized,
      },
    }));
    bringToFront(name);
  }

  function closeWindow(name: WindowName) {
    setWindows((prev) => ({
      ...prev,
      [name]: createInitialWindowState(false),
    }));

    if (name === "projectDetails") {
      setSelectedProject(null);
    }

    setWindowOrder((prev) => {
      const remaining = prev.filter((item) => item !== name);
      return [name, ...remaining];
    });
  }

  function handleTaskbarClick(name: WindowName) {
    const isTopAndVisible = activeWindow === name && !windows[name].minimized;

    if (isTopAndVisible) {
      minimizeWindow(name);
    } else {
      openWindow(name);
    }
  }

  function openProjectDetails(project: PortfolioProject) {
    setSelectedProject(project);
    setWindows((prev) => ({
      ...prev,
      projectDetails: {
        open: true,
        minimized: false,
        maximized: false,
        position: null,
        size: null,
      },
    }));
    bringToFront("projectDetails");
  }

  function handleBackToProjects() {
    closeWindow("projectDetails");
    openWindow("projects");
  }

  function handleOpenProjectsSearch() {
    openWindow("projects");
    setProjectsSearchOpen(true);
  }

  /* =========================================
     SHARED DRAG & RESIZE HANDLERS
  ========================================= */

  function startDraggingWindow(
    name: WindowName,
    event: ReactPointerEvent<HTMLElement>,
  ) {
    if (
      windows[name].maximized ||
      window.innerWidth <= MOBILE_DRAG_BREAKPOINT
    ) {
      return;
    }

    if ((event.target as HTMLElement).closest(".window-controls")) {
      return;
    }

    const windowElement = event.currentTarget.closest(
      ".xp-window",
    ) as HTMLElement | null;

    if (!windowElement) {
      return;
    }

    event.preventDefault();
    bringToFront(name);

    const windowRectangle = windowElement.getBoundingClientRect();
    const pointerOffsetX = event.clientX - windowRectangle.left;
    const pointerOffsetY = event.clientY - windowRectangle.top;

    function handlePointerMove(moveEvent: PointerEvent) {
      const minimumX = -(windowRectangle.width - MIN_VISIBLE_WINDOW_WIDTH);
      const maximumX = window.innerWidth - MIN_VISIBLE_WINDOW_WIDTH;
      const maximumY = Math.max(
        0,
        window.innerHeight - TASKBAR_HEIGHT - TITLE_BAR_HEIGHT,
      );

      const newX = moveEvent.clientX - pointerOffsetX;
      const newY = moveEvent.clientY - pointerOffsetY;

      setWindows((prev) => ({
        ...prev,
        [name]: {
          ...prev[name],
          position: {
            x: Math.min(Math.max(minimumX, newX), maximumX),
            y: Math.min(Math.max(0, newY), maximumY),
          },
        },
      }));
    }

    function stopDragging() {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);
  }

  function handleWindowResizePointerDown(
    event: ReactPointerEvent<HTMLElement>,
  ) {
    if (window.innerWidth <= RESIZE_BREAKPOINT) {
      return;
    }

    const target = event.target as HTMLElement;
    const windowElement = target.closest(".xp-window") as HTMLElement | null;

    if (
      !windowElement ||
      windowElement.classList.contains("maximized-window")
    ) {
      return;
    }

    const windowRectangle = windowElement.getBoundingClientRect();
    const insideRightResizeArea =
      event.clientX >= windowRectangle.right - RESIZE_HANDLE_SIZE;
    const insideBottomResizeArea =
      event.clientY >= windowRectangle.bottom - RESIZE_HANDLE_SIZE;

    if (!insideRightResizeArea || !insideBottomResizeArea) {
      return;
    }

    const windowName = getWindowNameFromElement(windowElement);
    if (!windowName) {
      return;
    }

    const resizingWindow = windowElement;
    const resizingWindowName = windowName;

    event.preventDefault();
    event.stopPropagation();

    bringToFront(resizingWindowName);

    const startingPointerX = event.clientX;
    const startingPointerY = event.clientY;
    const startingWidth = windowRectangle.width;
    const startingHeight = windowRectangle.height;
    const minimumSize = MINIMUM_WINDOW_SIZES[resizingWindowName];

    const previousUserSelect = document.body.style.userSelect;
    const previousCursor = document.body.style.cursor;

    document.body.style.userSelect = "none";
    document.body.style.cursor = "nwse-resize";
    resizingWindow.classList.add("user-resized-window");

    function handlePointerMove(moveEvent: PointerEvent) {
      const requestedWidth =
        startingWidth + (moveEvent.clientX - startingPointerX);
      const requestedHeight =
        startingHeight + (moveEvent.clientY - startingPointerY);

      const availableWidth = Math.max(
        220,
        window.innerWidth - windowRectangle.left - 4,
      );
      const availableHeight = Math.max(
        180,
        window.innerHeight - TASKBAR_HEIGHT - windowRectangle.top - 4,
      );

      const nextWidth = Math.min(
        Math.max(Math.min(minimumSize.width, availableWidth), requestedWidth),
        availableWidth,
      );
      const nextHeight = Math.min(
        Math.max(
          Math.min(minimumSize.height, availableHeight),
          requestedHeight,
        ),
        availableHeight,
      );

      resizingWindow.style.width = `${nextWidth}px`;
      resizingWindow.style.height = `${nextHeight}px`;
      resizingWindow.style.maxHeight = "none";

      setWindows((prev) => ({
        ...prev,
        [resizingWindowName]: {
          ...prev[resizingWindowName],
          size: { width: nextWidth, height: nextHeight },
        },
      }));
    }

    function stopResizing() {
      document.body.style.userSelect = previousUserSelect;
      document.body.style.cursor = previousCursor;

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopResizing);
      window.removeEventListener("pointercancel", stopResizing);
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopResizing);
    window.addEventListener("pointercancel", stopResizing);
  }

  function handleWindowTitleBarDoubleClick(
    event: ReactMouseEvent<HTMLElement>,
  ) {
    const target = event.target as HTMLElement;
    const titleBar = target.closest(".xp-title-bar");

    if (!titleBar || target.closest(".window-controls")) {
      return;
    }

    const windowElement = titleBar.closest(".xp-window") as HTMLElement | null;
    if (!windowElement) {
      return;
    }

    const windowName = getWindowNameFromElement(windowElement);
    if (windowName) {
      toggleMaximizeWindow(windowName);
    }
  }

  function showDesktop() {
    setWindows((prev) => {
      const next = { ...prev };
      (Object.keys(next) as WindowName[]).forEach((name) => {
        if (next[name].open) {
          next[name] = { ...next[name], minimized: true };
        }
      });
      return next;
    });
    setStartMenuOpen(false);
    setSelectedDesktopIcon(null);
  }

  function handleDesktopBackgroundClick(event: ReactMouseEvent<HTMLElement>) {
    if (event.target === event.currentTarget) {
      setSelectedDesktopIcon(null);
      setStartMenuOpen(false);
    }
  }

  function openTarget(target: DesktopIconId | TerminalTarget) {
    if (
      target === "welcome" ||
      target === "about" ||
      target === "projects" ||
      target === "resume" ||
      target === "contact" ||
      target === "terminal"
    ) {
      openWindow(target);
      return;
    }

    const matchedProject = projects.find((project) => project.id === target);
    if (matchedProject) {
      openProjectDetails(matchedProject);
    }
  }

  return (
    <>
      <main
        className={`desktop desktop-${desktopBootState}`}
        aria-hidden={desktopBootState !== "ready"}
        inert={desktopBootState !== "ready"}
        onMouseDown={handleDesktopBackgroundClick}
        onPointerDownCapture={handleWindowResizePointerDown}
        onDoubleClickCapture={handleWindowTitleBarDoubleClick}
      >
        <DesktopIcons
          selectedIcon={selectedDesktopIcon}
          onSelectIcon={setSelectedDesktopIcon}
          onOpenIcon={openTarget}
          onClearSelection={() => setSelectedDesktopIcon(null)}
        />

        {windows.welcome.open && !windows.welcome.minimized && (
          <WelcomeWindow
            profile={profile}
            isActive={activeWindow === "welcome"}
            isMaximized={windows.welcome.maximized}
            zIndex={getZIndex("welcome")}
            position={windows.welcome.position}
            onFocus={() => bringToFront("welcome")}
            onClose={() => closeWindow("welcome")}
            onMinimize={() => minimizeWindow("welcome")}
            onMaximize={() => toggleMaximizeWindow("welcome")}
            onOpenProjects={() => openWindow("projects")}
            onOpenResume={() => openWindow("resume")}
            onTitleBarPointerDown={(event) =>
              startDraggingWindow("welcome", event)
            }
          />
        )}

        {windows.about.open && !windows.about.minimized && (
          <AboutWindow
            profile={profile}
            isActive={activeWindow === "about"}
            isMaximized={windows.about.maximized}
            zIndex={getZIndex("about")}
            position={windows.about.position}
            onFocus={() => bringToFront("about")}
            onClose={() => closeWindow("about")}
            onMinimize={() => minimizeWindow("about")}
            onMaximize={() => toggleMaximizeWindow("about")}
            onOpenProjects={() => openWindow("projects")}
            onOpenResume={() => openWindow("resume")}
            onOpenSearch={handleOpenProjectsSearch}
            onTitleBarPointerDown={(event) =>
              startDraggingWindow("about", event)
            }
          />
        )}

        {windows.resume.open && !windows.resume.minimized && (
          <ResumeWindow
            profile={profile}
            projects={projects}
            isActive={activeWindow === "resume"}
            isMaximized={windows.resume.maximized}
            zIndex={getZIndex("resume")}
            position={windows.resume.position}
            onFocus={() => bringToFront("resume")}
            onClose={() => closeWindow("resume")}
            onMinimize={() => minimizeWindow("resume")}
            onMaximize={() => toggleMaximizeWindow("resume")}
            onOpenProjects={() => openWindow("projects")}
            onTitleBarPointerDown={(event) =>
              startDraggingWindow("resume", event)
            }
          />
        )}

        {windows.contact.open && !windows.contact.minimized && (
          <ContactWindow
            profile={profile}
            isActive={activeWindow === "contact"}
            isMaximized={windows.contact.maximized}
            zIndex={getZIndex("contact")}
            position={windows.contact.position}
            onFocus={() => bringToFront("contact")}
            onClose={() => closeWindow("contact")}
            onMinimize={() => minimizeWindow("contact")}
            onMaximize={() => toggleMaximizeWindow("contact")}
            onOpenProjects={() => openWindow("projects")}
            onTitleBarPointerDown={(event) =>
              startDraggingWindow("contact", event)
            }
          />
        )}

        {windows.projects.open && !windows.projects.minimized && (
          <ProjectsWindow
            projects={projects}
            githubUrl={profile.githubUrl}
            isActive={activeWindow === "projects"}
            isMaximized={windows.projects.maximized}
            zIndex={getZIndex("projects")}
            position={windows.projects.position}
            canForwardToProject={selectedProject !== null}
            searchOpen={projectsSearchOpen}
            onSetSearchOpen={setProjectsSearchOpen}
            onFocus={() => bringToFront("projects")}
            onClose={() => closeWindow("projects")}
            onMinimize={() => minimizeWindow("projects")}
            onMaximize={() => toggleMaximizeWindow("projects")}
            onOpenProject={openProjectDetails}
            onForwardToProject={() => {
              if (selectedProject) {
                openWindow("projectDetails");
              }
            }}
            onOpenTerminal={() => openWindow("terminal")}
            onTitleBarPointerDown={(event) =>
              startDraggingWindow("projects", event)
            }
          />
        )}

        {selectedProject && !windows.projectDetails.minimized && (
          <ProjectDetailsWindow
            project={selectedProject}
            isActive={activeWindow === "projectDetails"}
            isMaximized={windows.projectDetails.maximized}
            zIndex={getZIndex("projectDetails")}
            position={windows.projectDetails.position}
            onFocus={() => bringToFront("projectDetails")}
            onClose={() => closeWindow("projectDetails")}
            onBackToProjects={handleBackToProjects}
            onOpenSearch={handleOpenProjectsSearch}
            onMinimize={() => minimizeWindow("projectDetails")}
            onMaximize={() => toggleMaximizeWindow("projectDetails")}
            onTitleBarPointerDown={(event) =>
              startDraggingWindow("projectDetails", event)
            }
          />
        )}

        {windows.terminal.open && !windows.terminal.minimized && (
          <TerminalWindow
            profile={profile}
            projects={projects}
            isActive={activeWindow === "terminal"}
            isMaximized={windows.terminal.maximized}
            zIndex={getZIndex("terminal")}
            position={windows.terminal.position}
            onFocus={() => bringToFront("terminal")}
            onClose={() => closeWindow("terminal")}
            onMinimize={() => minimizeWindow("terminal")}
            onMaximize={() => toggleMaximizeWindow("terminal")}
            onOpenTarget={openTarget}
            onTitleBarPointerDown={(event) =>
              startDraggingWindow("terminal", event)
            }
          />
        )}

        <StartMenu
          profile={profile}
          isOpen={startMenuOpen}
          onClose={() => setStartMenuOpen(false)}
          onOpenWelcome={() => openWindow("welcome")}
          onOpenAbout={() => openWindow("about")}
          onOpenProjects={() => openWindow("projects")}
          onOpenResume={() => openWindow("resume")}
          onOpenContact={() => openWindow("contact")}
          onOpenTerminal={() => openWindow("terminal")}
          onReplayBoot={replayBootScreen}
        />

        <Taskbar
          startMenuOpen={startMenuOpen}
          soundMuted={soundMuted}
          welcomeOpen={windows.welcome.open}
          welcomeMinimized={windows.welcome.minimized}
          aboutOpen={windows.about.open}
          aboutMinimized={windows.about.minimized}
          projectsOpen={windows.projects.open}
          projectsMinimized={windows.projects.minimized}
          resumeOpen={windows.resume.open}
          resumeMinimized={windows.resume.minimized}
          contactOpen={windows.contact.open}
          contactMinimized={windows.contact.minimized}
          projectDetailsOpen={selectedProject !== null}
          projectDetailsMinimized={windows.projectDetails.minimized}
          selectedProjectTitle={selectedProject?.title ?? ""}
          terminalOpen={windows.terminal.open}
          terminalMinimized={windows.terminal.minimized}
          activeWindow={activeWindow}
          onToggleStartMenu={() => setStartMenuOpen((prev) => !prev)}
          onToggleSound={() => setSoundMuted((prev) => !prev)}
          onShowDesktop={showDesktop}
          onOpenWelcome={() => openWindow("welcome")}
          onOpenTerminal={() => openWindow("terminal")}
          onWelcomeTaskbarClick={() => handleTaskbarClick("welcome")}
          onAboutTaskbarClick={() => handleTaskbarClick("about")}
          onProjectsTaskbarClick={() => handleTaskbarClick("projects")}
          onResumeTaskbarClick={() => handleTaskbarClick("resume")}
          onContactTaskbarClick={() => handleTaskbarClick("contact")}
          onProjectDetailsTaskbarClick={() =>
            handleTaskbarClick("projectDetails")
          }
          onTerminalTaskbarClick={() => handleTaskbarClick("terminal")}
        />
      </main>

      <BootScreen
        onStart={startDesktopBoot}
        onFinish={finishDesktopBoot}
        replayCount={replayCount}
        soundMuted={soundMuted}
      />
    </>
  );
}
