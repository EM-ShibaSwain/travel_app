import { ImageResponse } from "next/og";

type Options = {
  size: number;
  /** Maskable icons fill the square and keep the mark inside the 80% safe zone. */
  maskable?: boolean;
};

/** Renders the Roadbook mark as a PNG for the manifest, favicon and Apple touch icon. */
export function brandIcon({ size, maskable = false }: Options) {
  const mark = maskable ? size * 0.56 : size;
  const radius = maskable ? 0 : size * 0.22;
  return new ImageResponse(
    (
      <div
        style={{
          width: size,
          height: size,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: maskable ? "#141517" : "transparent",
        }}
      >
        <div
          style={{
            width: mark,
            height: mark,
            borderRadius: radius,
            background: "#141517",
            display: "flex",
          }}
        >
          <svg width={mark} height={mark} viewBox="0 0 28 28">
            <path d="M8 21c0-7 12-6 12-13" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="20" cy="8" r="2.6" fill="#E8590C" />
          </svg>
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}
