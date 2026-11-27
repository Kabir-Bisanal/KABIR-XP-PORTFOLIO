"use client";

import { useEffect, useState } from "react";
import XpIcon from "@/components/XpIcons";

type TaskbarClockProps = {
  soundMuted: boolean;
  onToggleSound: () => void;
};

export default function TaskbarClock({
  soundMuted,
  onToggleSound,
}: TaskbarClockProps) {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  useEffect(() => {
    function updateClock() {
      setCurrentTime(new Date());
    }

    updateClock();

    const clockInterval = window.setInterval(updateClock, 1000);

    return () => {
      window.clearInterval(clockInterval);
    };
  }, []);

  const formattedTime = currentTime
    ? currentTime.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    : "--:--";

  const formattedDate = currentTime
    ? currentTime.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "--/--/----";

  const fullDate = currentTime
    ? currentTime.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "Loading date";

  return (
    <div className="system-tray taskbar-clock" title={fullDate}>
      <button
        type="button"
        className="tray-volume-button"
        aria-label={soundMuted ? "Unmute startup sound" : "Mute startup sound"}
        title={
          soundMuted
            ? "Sound muted (click to unmute)"
            : "Sound on (click to mute)"
        }
        onClick={onToggleSound}
      >
        <XpIcon name={soundMuted ? "volume-muted" : "volume"} size={14} />
      </button>

      <div className="taskbar-clock-information">
        <time dateTime={currentTime?.toISOString()}>{formattedTime}</time>

        <span className="taskbar-clock-date">{formattedDate}</span>
      </div>
    </div>
  );
}
