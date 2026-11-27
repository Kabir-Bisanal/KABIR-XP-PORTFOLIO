import type { CSSProperties } from "react";

export type XpIconName =
  | "computer"
  | "user"
  | "folder"
  | "topicora"
  | "smartstock"
  | "resume"
  | "mail"
  | "terminal"
  | "globe"
  | "desktop"
  | "start-flag"
  | "volume"
  | "volume-muted"
  | "search"
  | "graduation"
  | "skills"
  | "help"
  | "power"
  | "info"
  | "location"
  | "link"
  | "database"
  | "code";

type XpIconProps = {
  name: XpIconName;
  size?: number;
  className?: string;
  style?: CSSProperties;
};

export default function XpIcon({
  name,
  size = 20,
  className,
  style,
}: XpIconProps) {
  const sharedProps = {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className,
    style,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "start-flag":
      return (
        <svg {...sharedProps} viewBox="0 0 24 24">
          <path
            d="M3 4.5C6 3.5 8.5 3.7 11 4.8L9.6 10.6C7.3 9.7 5 9.6 2 10.4L3 4.5Z"
            fill="#F25022"
          />
          <path
            d="M12.4 5.3C15.2 6.4 17.8 6.5 21 5.4L19.6 11.4C16.7 12.3 14.3 12.1 11 11L12.4 5.3Z"
            fill="#7FBA00"
          />
          <path
            d="M1.6 12C4.6 11.1 7 11.3 9.3 12.2L8 18.2C5.7 17.3 3.4 17.2 0.4 18L1.6 12Z"
            fill="#00A4EF"
          />
          <path
            d="M10.7 12.6C14 13.7 16.4 13.9 19.3 13L18 19C15.1 19.9 12.6 19.7 9.4 18.6L10.7 12.6Z"
            fill="#FFB900"
          />
        </svg>
      );

    case "computer":
      return (
        <svg {...sharedProps}>
          <rect
            x="4"
            y="4"
            width="24"
            height="17"
            rx="2.5"
            fill="#E3EAF4"
            stroke="#365B8F"
            strokeWidth="1.6"
          />
          <rect x="6.5" y="6.5" width="19" height="12" rx="1" fill="#2B7CE9" />
          <path
            d="M6.5 14.5C11 12.5 16 12.5 25.5 15V18.5H6.5V14.5Z"
            fill="#57B547"
          />
          <rect x="12.5" y="21" width="7" height="3" fill="#9BB1CE" />
          <rect
            x="8"
            y="24"
            width="16"
            height="3.5"
            rx="1.2"
            fill="#D8E1EE"
            stroke="#4B668D"
            strokeWidth="1.3"
          />
        </svg>
      );

    case "user":
      return (
        <svg {...sharedProps}>
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="4"
            fill="#DCEBFA"
            stroke="#2D5DA8"
            strokeWidth="1.5"
          />
          <circle
            cx="16"
            cy="12"
            r="4.5"
            fill="#F6C89F"
            stroke="#8C5A3C"
            strokeWidth="1.2"
          />
          <path
            d="M8.5 26C9.3 20.8 12.4 18.5 16 18.5C19.6 18.5 22.7 20.8 23.5 26H8.5Z"
            fill="#2E74D1"
            stroke="#1C4B91"
            strokeWidth="1.2"
          />
        </svg>
      );

    case "folder":
      return (
        <svg {...sharedProps}>
          <path
            d="M3 8.5C3 7.1 4.1 6 5.5 6H12.2L14.5 8.5H26.5C27.9 8.5 29 9.6 29 11V24.5C29 25.9 27.9 27 26.5 27H5.5C4.1 27 3 25.9 3 24.5V8.5Z"
            fill="#F4C144"
            stroke="#B67B13"
            strokeWidth="1.5"
          />
          <path
            d="M3.5 12H28.5V24.5C28.5 25.6 27.6 26.5 26.5 26.5H5.5C4.4 26.5 3.5 25.6 3.5 24.5V12Z"
            fill="#FFD966"
          />
        </svg>
      );

    case "topicora":
      return (
        <svg {...sharedProps}>
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="3"
            fill="#FFFFFF"
            stroke="#2B5AA6"
            strokeWidth="1.6"
          />
          <rect x="4" y="4" width="24" height="6.5" rx="2" fill="#2A75E3" />
          <rect x="7" y="13" width="8" height="7" rx="1" fill="#6BB2F8" />
          <path
            d="M17.5 14H25M17.5 17.5H25M7 23H25"
            stroke="#4E6684"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "smartstock":
      return (
        <svg {...sharedProps}>
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="3"
            fill="#F7FAFF"
            stroke="#25589E"
            strokeWidth="1.6"
          />
          <rect x="8" y="17" width="4" height="7" rx="0.8" fill="#3B8AE8" />
          <rect x="14" y="12" width="4" height="12" rx="0.8" fill="#51B54A" />
          <rect x="20" y="9" width="4" height="15" rx="0.8" fill="#F09A2B" />
          <path
            d="M7.5 13L13.5 9.5L19 11L24.5 6.5"
            stroke="#174999"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "resume":
      return (
        <svg {...sharedProps}>
          <path
            d="M7 3.5H20L25.5 9V28.5H7V3.5Z"
            fill="#FFFFFF"
            stroke="#3B5D95"
            strokeWidth="1.6"
          />
          <path
            d="M20 3.5V9H25.5"
            fill="#D4E2F7"
            stroke="#3B5D95"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <rect x="10" y="12" width="12" height="2.4" rx="1" fill="#2567C7" />
          <path
            d="M10 17.5H22M10 21H22M10 24.5H17.5"
            stroke="#6F84A3"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "mail":
      return (
        <svg {...sharedProps}>
          <rect
            x="3.5"
            y="7"
            width="25"
            height="18"
            rx="2.5"
            fill="#FFFDF5"
            stroke="#2B5CA8"
            strokeWidth="1.6"
          />
          <path
            d="M4.5 8.5L16 17.5L27.5 8.5"
            stroke="#2B5CA8"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 23.5L12 16M27.5 23.5L20 16"
            stroke="#8BA9D6"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "terminal":
      return (
        <svg {...sharedProps}>
          <rect
            x="3.5"
            y="5"
            width="25"
            height="22"
            rx="2.5"
            fill="#141923"
            stroke="#3C629C"
            strokeWidth="1.6"
          />
          <rect x="4.5" y="5.8" width="23" height="4.2" fill="#246FD8" />
          <path
            d="M8.5 14L13 17.5L8.5 21"
            stroke="#63E26B"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 21H22.5"
            stroke="#E8EEF7"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case "globe":
      return (
        <svg {...sharedProps}>
          <circle
            cx="16"
            cy="16"
            r="12"
            fill="#3B93EE"
            stroke="#164A96"
            strokeWidth="1.6"
          />
          <path
            d="M11 8.5C13.5 9.5 15 11.5 13.5 14C12 16 14 18 15.5 20.5C14 23 11 23.5 9.5 21.5C7 19 6.5 13 11 8.5Z"
            fill="#66C252"
          />
          <path
            d="M19 9.5C22 10.5 24.5 13.5 23.5 17C22.5 19.5 20 20.5 18.5 18.5C17 16.5 17 11.5 19 9.5Z"
            fill="#66C252"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.8"
            stroke="#BCE2FF"
            strokeWidth="1.2"
          />
        </svg>
      );

    case "desktop":
      return (
        <svg {...sharedProps}>
          <rect
            x="4"
            y="5"
            width="24"
            height="21"
            rx="2"
            fill="#4799EE"
            stroke="#184994"
            strokeWidth="1.6"
          />
          <path d="M4 17C10 15 18 15 28 18V24H4V17Z" fill="#5DB94A" />
          <rect x="4" y="22.5" width="24" height="3.5" fill="#1458BF" />
          <rect x="6.5" y="8" width="4" height="4" rx="0.6" fill="#FFE27A" />
          <rect x="6.5" y="13.5" width="4" height="4" rx="0.6" fill="#FFFFFF" />
        </svg>
      );

    case "volume":
      return (
        <svg {...sharedProps}>
          <path
            d="M6 12.5H11.5L18.5 6.5V25.5L11.5 19.5H6V12.5Z"
            fill="#E7F2FF"
            stroke="#0F4691"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M22 11.5C23.8 13.7 23.8 18.3 22 20.5M25 8.5C28 12.5 28 19.5 25 23.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "volume-muted":
      return (
        <svg {...sharedProps}>
          <path
            d="M6 12.5H11.5L18.5 6.5V25.5L11.5 19.5H6V12.5Z"
            fill="#D0DDF0"
            stroke="#0F4691"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M21.5 12.5L27.5 19.5M27.5 12.5L21.5 19.5"
            stroke="#FFD6D6"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "search":
      return (
        <svg {...sharedProps}>
          <circle
            cx="13.5"
            cy="13.5"
            r="7.5"
            fill="#DCEEFF"
            stroke="#275BA8"
            strokeWidth="2"
          />
          <path
            d="M19.2 19.2L27 27"
            stroke="#9C6A24"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "graduation":
      return (
        <svg {...sharedProps}>
          <path
            d="M3 13L16 7L29 13L16 19L3 13Z"
            fill="#245EC4"
            stroke="#143C85"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 16V22C8.5 24 11.8 25.5 16 25.5C20.2 25.5 23.5 24 23.5 22V16"
            fill="#3C79DB"
            stroke="#143C85"
            strokeWidth="1.4"
          />
          <path
            d="M27 14V22"
            stroke="#EAB237"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "skills":
      return (
        <svg {...sharedProps}>
          <circle
            cx="16"
            cy="16"
            r="10.5"
            fill="#DCE9FA"
            stroke="#2D5DA8"
            strokeWidth="1.6"
          />
          <path
            d="M12.5 12L8.5 16L12.5 20M19.5 12L23.5 16L19.5 20M17.2 10.5L14.8 21.5"
            stroke="#1A4B99"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "help":
      return (
        <svg {...sharedProps}>
          <circle
            cx="16"
            cy="16"
            r="12"
            fill="#3B8AE8"
            stroke="#164A96"
            strokeWidth="1.6"
          />
          <path
            d="M12.8 12.2C13.2 10.2 14.5 9.2 16.3 9.2C18.3 9.2 19.6 10.4 19.6 12.1C19.6 13.7 18.4 14.6 16.9 15.4C16.1 15.8 15.8 16.5 15.8 17.6V18.3"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="15.8" cy="22.3" r="1.4" fill="#FFFFFF" />
        </svg>
      );

    case "power":
      return (
        <svg {...sharedProps}>
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="5"
            fill="#DF4B2C"
            stroke="#8B1F0E"
            strokeWidth="1.6"
          />
          <path
            d="M16 9V15.5M11.8 11.5C10.1 12.8 9.2 15 9.6 17.3C10.2 20.4 12.9 22.6 16 22.6C19.1 22.6 21.8 20.4 22.4 17.3C22.8 15 21.9 12.8 20.2 11.5"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "info":
      return (
        <svg {...sharedProps}>
          <circle
            cx="16"
            cy="16"
            r="12"
            fill="#2A7CE6"
            stroke="#164A96"
            strokeWidth="1.6"
          />
          <circle cx="16" cy="10.2" r="1.5" fill="#FFFFFF" />
          <path
            d="M16 14.5V22.5"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "location":
      return (
        <svg {...sharedProps}>
          <path
            d="M16 4C11.3 4 7.5 7.7 7.5 12.4C7.5 18.6 16 28 16 28C16 28 24.5 18.6 24.5 12.4C24.5 7.7 20.7 4 16 4Z"
            fill="#DF4B2C"
            stroke="#8D210E"
            strokeWidth="1.5"
          />
          <circle cx="16" cy="12.5" r="3.4" fill="#FFFFFF" />
        </svg>
      );

    case "link":
      return (
        <svg {...sharedProps}>
          <path
            d="M13.5 18.5L18.5 13.5M11 14L8.5 16.5C6.8 18.2 6.8 21 8.5 22.7C10.2 24.4 13 24.4 14.7 22.7L17.2 20.2M21 18L23.5 15.5C25.2 13.8 25.2 11 23.5 9.3C21.8 7.6 19 7.6 17.3 9.3L14.8 11.8"
            stroke="#215DC6"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "database":
      return (
        <svg {...sharedProps}>
          <ellipse
            cx="16"
            cy="8.5"
            rx="9"
            ry="3.5"
            fill="#7AB8F5"
            stroke="#24589E"
            strokeWidth="1.5"
          />
          <path
            d="M7 8.5V23.5C7 25.4 11 27 16 27C21 27 25 25.4 25 23.5V8.5"
            fill="#4F97E8"
            stroke="#24589E"
            strokeWidth="1.5"
          />
          <path
            d="M7 13.5C7 15.4 11 17 16 17C21 17 25 15.4 25 13.5M7 18.5C7 20.4 11 22 16 22C21 22 25 20.4 25 18.5"
            stroke="#24589E"
            strokeWidth="1.4"
          />
        </svg>
      );

    case "code":
      return (
        <svg {...sharedProps}>
          <rect
            x="4"
            y="5"
            width="24"
            height="22"
            rx="2.5"
            fill="#EEF5FF"
            stroke="#265CA8"
            strokeWidth="1.6"
          />
          <path
            d="M11.5 12L7.5 16L11.5 20M20.5 12L24.5 16L20.5 20M17.5 10.5L14.5 21.5"
            stroke="#1C50A3"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
