import type { CSSProperties } from "react";
import {
  rasterize,
  type Layer,
  type Pixel,
  type PixelIcon,
  type Shape,
} from "@/components/pixelArt";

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

/* ---------- palette (light → dark) ---------- */

const BLUE = ["#a9d6ff", "#62adf7", "#2b7ce9", "#1a5bc4", "#10409a"];
const BLUE_OUT = "#0a2a66";
const YELLOW = ["#fff4b8", "#ffe07a", "#f7c948", "#e6a823", "#c98a16"];
const YELLOW_OUT = "#80530a";
const PAPER = ["#ffffff", "#f5f7fb", "#e6ebf3", "#d3dbe7"];
const PAPER_OUT = "#4f607c";
const GREEN = ["#c4f59a", "#86dc5c", "#45b22e", "#2c8c1d"];
const GREEN_OUT = "#1a5510";
const RED = ["#ffb9a6", "#ff6f4f", "#e33b1f", "#b3230f"];
const RED_OUT = "#651206";
const GREY = ["#ffffff", "#e6e6e6", "#c6c6c6", "#9d9d9d"];
const GREY_OUT = "#474747";
const SKIN = ["#ffe3c6", "#f7c89c", "#e3a676"];
const SKIN_OUT = "#80502f";
const BEIGE = ["#fdfbf2", "#eee8d4", "#d9cfb2", "#bcb08c"];
const BEIGE_OUT = "#615942";
const DARK = ["#6a6a80", "#45455a", "#2a2a38"];
const DARK_OUT = "#0d0d14";
const TEXT = ["#8794ab"];
const WHITE = ["#ffffff"];

/* ---------- shape helpers ---------- */

const rect = (
  x: number,
  y: number,
  w: number,
  h: number,
  r?: number,
): Shape => ({ t: "rect", x, y, w, h, r });
const ell = (cx: number, cy: number, rx: number, ry = rx): Shape => ({
  t: "ellipse",
  cx,
  cy,
  rx,
  ry,
});
const poly = (...pts: [number, number][]): Shape => ({ t: "poly", pts });
const line = (w: number, ...pts: [number, number][]): Shape => ({
  t: "line",
  pts,
  w,
});
const L = (
  shapes: Shape | Shape[],
  ramp: string[],
  outline?: string,
  extra: Partial<Layer> = {},
): Layer => ({
  shapes: Array.isArray(shapes) ? shapes : [shapes],
  ramp,
  outline,
  ...extra,
});

const textLines = (x: number, ys: number[], widths: number[]): Layer =>
  L(
    ys.map((y, i) => rect(x, y, widths[i] ?? widths[widths.length - 1], 1.4)),
    TEXT,
  );

/** A white window with a blue title bar, shared by several icons. */
const windowFrame = (): Layer[] => [
  L(rect(3, 4, 26, 24, 1), PAPER, PAPER_OUT),
  L(rect(3, 4, 26, 6, 1), BLUE, BLUE_OUT),
  L(rect(23.5, 5.8, 3, 2.4), RED, undefined, { bevel: false }),
];

const monitor = (screen: Layer[]): PixelIcon => [
  L(rect(12, 21, 8, 3.5), BEIGE, BEIGE_OUT),
  L(rect(7, 23.5, 18, 5, 1.5), BEIGE, BEIGE_OUT),
  L(rect(3, 3, 26, 20, 2), BEIGE, BEIGE_OUT),
  L(rect(6, 5.5, 20, 14), BLUE, BLUE_OUT),
  ...screen,
];

const speaker: Layer = L(
  poly([4, 12], [9, 12], [16, 5.5], [16, 26.5], [9, 20], [4, 20]),
  GREY,
  GREY_OUT,
);
const WAVE = ["#62adf7", "#2b7ce9"];

/* ---------- icons ---------- */

const ICONS: Record<Exclude<XpIconName, "start-flag">, PixelIcon> = {
  user: [
    L(
      poly([6, 30], [7.5, 23], [12, 19.5], [20, 19.5], [24.5, 23], [26, 30]),
      GREEN,
      GREEN_OUT,
    ),
    L(poly([13, 19.6], [19, 19.6], [16, 23.5]), WHITE, undefined, {
      bevel: false,
    }),
    L(ell(16, 12, 6.2, 6.8), SKIN, SKIN_OUT),
    L(ell(16, 10.2, 6.8, 5.2), ["#b7773f", "#87532a", "#5e3819"], "#3a200c", {
      cut: [rect(9.9, 11, 12.2, 10)],
    }),
    L([rect(13, 13, 1.3, 1.6), rect(17.7, 13, 1.3, 1.6)], ["#3a2a20"]),
  ],

  folder: [
    L(
      poly([3, 7], [12, 7], [14.5, 10], [27, 10], [27, 26], [3, 26]),
      YELLOW.slice(2),
      YELLOW_OUT,
    ),
    L(rect(6, 11.5, 19, 11), PAPER, PAPER_OUT),
    L(
      poly([6.5, 14.5], [30.5, 14.5], [27, 27.5], [2.5, 27.5]),
      YELLOW,
      YELLOW_OUT,
    ),
  ],

  topicora: [
    ...windowFrame(),
    L(rect(6, 12.5, 9.5, 8), ["#cfe9ff", "#8fcaff"], BLUE_OUT),
    L(ell(9.5, 21, 7, 3.6), GREEN, undefined, {
      clip: rect(6.6, 13.1, 8.3, 6.8),
      bevel: false,
    }),
    textLines(17.5, [13, 16, 19], [8.5, 8.5, 6]),
    textLines(6, [22.5, 25], [20, 15]),
  ],

  smartstock: [
    L(rect(3, 4, 26, 24, 1), PAPER, PAPER_OUT),
    L(
      [rect(5, 10, 22, 0.8), rect(5, 16, 22, 0.8), rect(5, 22, 22, 0.8)],
      ["#d7e2f0"],
    ),
    L(rect(7, 17, 4.5, 9), BLUE, BLUE_OUT),
    L(rect(13.5, 13, 4.5, 13), GREEN, GREEN_OUT),
    L(
      rect(20, 9, 4.5, 17),
      ["#ffd59f", "#ffa645", "#f07f10", "#c55e00"],
      "#703500",
    ),
    L(line(1.6, [6, 15], [13, 10.5], [18.5, 9], [26, 5.5]), ["#d42a12"]),
    L(rect(5, 26, 22, 1.2), ["#4f607c"]),
  ],

  resume: [
    L(poly([6, 3], [20, 3], [26, 9], [26, 29], [6, 29]), PAPER, PAPER_OUT),
    L(poly([20, 3], [20, 9], [26, 9]), GREY.slice(1), GREY_OUT),
    L(rect(9, 7, 8, 2.6), BLUE.slice(2)),
    textLines(9, [12.5, 15.5, 18.5, 21.5, 24.5], [14, 14, 12, 14, 9]),
  ],

  mail: [
    L(
      rect(3, 8, 26, 17),
      ["#fffdf3", "#f8f0d6", "#e8dbb4", "#d4c495"],
      "#6e5f3a",
    ),
    L(
      [line(1.2, [4.5, 24], [13, 16.5]), line(1.2, [27.5, 24], [19, 16.5])],
      ["#bfae7c"],
    ),
    L(line(1.4, [4, 9], [16, 18.5], [28, 9]), ["#6e5f3a"]),
  ],

  terminal: [
    L(rect(2, 4, 28, 24, 1), GREY, GREY_OUT),
    L(rect(2, 4, 28, 5, 1), BLUE, BLUE_OUT),
    L(rect(4.5, 10.5, 23, 15), ["#1d1d1d", "#0c0c0c"], "#000000", {
      bevel: false,
    }),
    L(line(1.8, [8, 14], [12, 17.5], [8, 21]), ["#53ff53"]),
    L(rect(13.5, 20, 6.5, 1.8), ["#53ff53"]),
  ],

  computer: monitor([
    L(ell(13, 21, 15, 6), GREEN, undefined, {
      clip: rect(6.6, 6.1, 18.8, 12.8),
      bevel: false,
    }),
    L(ell(20, 9, 2.4), ["#ffffff", "#eaf5ff"], undefined, { bevel: false }),
  ]),

  desktop: monitor([
    L(ell(13, 21, 15, 6), GREEN, undefined, {
      clip: rect(6.6, 6.1, 18.8, 12.8),
      bevel: false,
    }),
    L(rect(6.6, 17, 18.8, 2), BLUE.slice(2)),
    L(rect(6.6, 17, 4.5, 2), ["#5fd04a"]),
  ]),

  globe: [
    L(ell(16, 16, 12.5), BLUE, BLUE_OUT),
    L(
      [
        poly(
          [7, 9],
          [13.5, 6.5],
          [15.5, 11],
          [11, 15],
          [12.5, 20.5],
          [9, 20],
          [5.5, 14],
        ),
        poly(
          [18, 13],
          [25, 11.5],
          [27.5, 17],
          [23, 25],
          [19, 22.5],
          [20.5, 17.5],
        ),
        ell(20.5, 7.5, 3.2, 1.7),
      ],
      GREEN,
      GREEN_OUT,
      { clip: ell(16, 16, 11.6) },
    ),
  ],

  volume: [
    speaker,
    L(ell(16, 16, 11, 12), WAVE, undefined, {
      cut: [ell(16, 16, 9.3, 10.3), rect(0, 0, 18.5, 32)],
    }),
    L(ell(16, 16, 6.5, 7.5), WAVE, undefined, {
      cut: [ell(16, 16, 4.8, 5.8), rect(0, 0, 18.5, 32)],
    }),
  ],

  "volume-muted": [
    speaker,
    L(
      [line(3.8, [19.5, 10], [28.5, 22]), line(3.8, [28.5, 10], [19.5, 22])],
      [RED_OUT],
    ),
    L(
      [line(2, [19.5, 10], [28.5, 22]), line(2, [28.5, 10], [19.5, 22])],
      ["#ff5a3a"],
    ),
  ],

  search: [
    L(line(4.4, [19.5, 19.5], [27, 27]), ["#7a4a24", "#56321a"], "#2e1808"),
    L(ell(13, 13, 9.5), GREY, GREY_OUT, { cut: [ell(13, 13, 6.4)] }),
    L(ell(13, 13, 6.4), ["#f0f9ff", "#c4e6ff", "#8ecbf5"]),
  ],

  graduation: [
    L(poly([8, 14], [24, 14], [24, 22], [16, 25.5], [8, 22]), DARK, DARK_OUT),
    L(poly([16, 5.5], [30, 12], [16, 18.5], [2, 12]), DARK, DARK_OUT),
    L(line(1.3, [16, 12], [26, 14.5], [26, 22]), ["#ffd23f"]),
    L(ell(26, 23.5, 1.6, 2.2), ["#ffe27a", "#e6a823"], YELLOW_OUT),
  ],

  skills: [
    L(rect(11, 6.5, 10, 7, 1.5), GREY, GREY_OUT, {
      cut: [rect(13.4, 9, 5.2, 5)],
    }),
    L(rect(3, 12, 26, 15.5, 1.5), RED, RED_OUT),
    L(rect(3.5, 16.5, 25, 1.2), ["#7a1a0c"]),
    L(rect(14, 15, 4, 4), YELLOW, YELLOW_OUT),
  ],

  help: [
    L(ell(16, 16, 13.5), BLUE, BLUE_OUT),
    L(
      [
        ell(16, 11.5, 6, 5.5),
        poly([17.5, 14.5], [21.2, 14.5], [17.6, 18], [14.5, 18]),
        rect(14.5, 16, 3, 4),
        rect(14.5, 21.5, 3, 3),
      ],
      WHITE,
      undefined,
      {
        cut: [
          ell(16, 11.5, 2.8, 2.4),
          poly([0, 11.5], [16, 11.5], [14.4, 32], [0, 32]),
        ],
      },
    ),
  ],

  info: [
    L(ell(16, 16, 13.5), BLUE, BLUE_OUT),
    L(
      [
        rect(14.5, 7, 3, 3),
        rect(14.5, 12, 3, 11),
        rect(12, 21.5, 8, 2.2),
        rect(12.5, 12, 3, 2),
      ],
      WHITE,
    ),
  ],

  power: [
    L(
      rect(3, 3, 26, 26, 4),
      ["#ffb48c", "#ff7c3d", "#e8521c", "#b8360c"],
      "#6a1904",
    ),
    L(ell(16, 17, 8.2), WHITE, undefined, {
      cut: [ell(16, 17, 5.6), poly([12, 0], [20, 0], [16, 16])],
    }),
    L(rect(14.6, 6.5, 2.8, 10.5), WHITE),
  ],

  location: [
    L(
      [ell(16, 12, 8.5), poly([8.6, 15], [23.4, 15], [16, 29.5])],
      RED,
      RED_OUT,
    ),
    L(ell(16, 12, 3.2), WHITE, RED_OUT, { bevel: false }),
  ],

  link: [
    L(rect(3, 11, 16, 9.5, 4.75), BLUE, BLUE_OUT, {
      cut: [rect(6.2, 14, 9.6, 3.5, 1.75)],
    }),
    L(rect(13, 11.5, 16, 9.5, 4.75), GREY, GREY_OUT, {
      cut: [rect(16.2, 14.5, 9.6, 3.5, 1.75)],
    }),
  ],

  database: [
    L([rect(6, 8, 20, 18), ell(16, 26, 10, 3.6)], BLUE, BLUE_OUT),
    L(
      [ell(16, 14.5, 10, 3.6), ell(16, 20.5, 10, 3.6)],
      ["#0f3a8a"],
      undefined,
      {
        cut: [ell(16, 13.3, 10, 3.6), ell(16, 19.3, 10, 3.6)],
        clip: rect(6.6, 0, 18.8, 32),
      },
    ),
    L(ell(16, 8, 10, 3.6), ["#e0f0ff", "#a9d6ff", "#7fc0fb"], BLUE_OUT),
  ],

  code: [
    ...windowFrame(),
    L(
      [
        line(2, [12, 14], [8, 18.5], [12, 23]),
        line(2, [20, 14], [24, 18.5], [20, 23]),
      ],
      ["#1a5bc4"],
    ),
    L(line(2, [17.8, 13.5], [14.2, 23.5]), ["#e33b1f"]),
  ],
};

/* ---------- rendering ---------- */

const cache = new Map<string, Pixel[]>();

function pixelsFor(name: Exclude<XpIconName, "start-flag">, res: number) {
  const key = `${name}:${res}`;
  let pixels = cache.get(key);
  if (!pixels) {
    pixels = rasterize(ICONS[name], res);
    cache.set(key, pixels);
  }
  return pixels;
}

export default function XpIcon({
  name,
  size = 20,
  className,
  style,
}: XpIconProps) {
  if (name === "start-flag") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={style}
        aria-hidden
      >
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
  }

  // Small icons: one art pixel per screen pixel. Large icons: chunky 2×2 pixels.
  const res = size >= 32 ? Math.round(size / 2) : Math.round(size);
  const pixels = pixelsFor(name, res);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${res} ${res}`}
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      className={className}
      style={{ imageRendering: "pixelated", ...style }}
      aria-hidden
    >
      {pixels.map((p) => (
        <rect
          key={`${p.x}-${p.y}`}
          x={p.x}
          y={p.y}
          width={p.w}
          height={1}
          fill={p.color}
        />
      ))}
    </svg>
  );
}
