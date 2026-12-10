import type { CSSProperties } from "react";

export function hostOf(url?: string | null) {
  if (!url) return "";
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/**
 * A website screenshot shown inside a browser window on a navy stage.
 * The screenshot is a tall capture of the page; when the parent `.group` is hovered or focused,
 * it scrolls slowly from top to bottom so visitors see more of the design. No script needed.
 */
export default function BrowserPreview({ src, url, alt, height = 280, className = "" }: {
  src: string;
  url?: string | null;
  alt: string;
  height?: number;
  className?: string;
}) {
  const host = hostOf(url);
  const view = { ["--bp-max" as string]: `${height}px` } as CSSProperties;
  return (
    <div className={`bp-stage ${className}`}>
      <span className="ring-accent ring-keep -right-20 -top-24 h-[220px] w-[220px]" aria-hidden="true" />
      <div className="bp-window">
        <div className="bp-bar" aria-hidden="true">
          <span className="bp-dots"><i /><i /><i /></span>
          {host && (
            <span className="bp-url">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
              {host}
            </span>
          )}
          <span className="bp-dots invisible"><i /><i /><i /></span>
        </div>
        <div className="bp-view" style={view}>
          <img src={src} alt={alt} loading="lazy" decoding="async" className="bp-img" />
        </div>
      </div>
    </div>
  );
}

export function ExternalIcon() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4h6v6" /><path d="M20 4 11 13" /><path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4" />
    </svg>
  );
}
