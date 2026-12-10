import { useEffect, useRef, useState, type ReactNode } from "react";
import "../../styles/ui/site-showcase.css";

export type ShowcaseSite = {
  name: string;
  url: string;
  kind: string;
  summary: string;
  tags: string[];
  screenshot: string;
};

export default function SiteShowcase({
  sites,
  onInspect,
}: {
  sites: ShowcaseSite[];
  /** called when a card is hovered or focused */
  onInspect?: (site: ShowcaseSite) => void;
}) {
  const [previewing, setPreviewing] = useState<ShowcaseSite | null>(null);

  return (
    <>
      <div className="siteShowcaseGrid">
        {sites.map((site) => (
          <article
            key={site.url}
            className="siteCard"
            onMouseEnter={() => onInspect?.(site)}
            onFocus={() => onInspect?.(site)}
          >
            <button
              type="button"
              className="siteShot"
              onClick={() => setPreviewing(site)}
              aria-label={`Open a live preview of ${site.name}`}
            >
              <BrowserBar url={site.url} />
              <img src={site.screenshot} alt="" width={960} height={600} loading="lazy" />
              <span className="siteShotHint" aria-hidden="true">
                Live preview
              </span>
            </button>

            <div className="siteBody">
              <span className="projectEyebrow">{site.kind}</span>

              <h3>
                {site.name}
                <a
                  href={site.url}
                  target="_blank"
                  rel="noreferrer"
                  className="projectLink"
                  aria-label={`Visit ${site.name}`}
                >
                  ↗
                </a>
              </h3>

              <p className="projectSummary">{site.summary}</p>

              <div className="techTags">
                {site.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <SitePreviewDialog site={previewing} onClose={() => setPreviewing(null)} />
    </>
  );
}

function BrowserBar({ url, children }: { url: string; children?: ReactNode }) {
  return (
    <span className="siteChrome">
      <span className="siteChromeDots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="siteChromeUrl">{url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
      {children}
    </span>
  );
}

function SitePreviewDialog({
  site,
  onClose,
}: {
  site: ShowcaseSite | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (site && !dialog.open) dialog.showModal();
    if (!site && dialog.open) dialog.close();
  }, [site]);

  return (
    <dialog
      ref={dialogRef}
      className="sitePreview"
      aria-label={site ? `Live preview of ${site.name}` : undefined}
      onClose={onClose}
      onClick={(e) => {
        // a click on the dimmed backdrop lands on the dialog itself
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      {site ? (
        <>
          <BrowserBar url={site.url}>
            <a className="sitePreviewAction" href={site.url} target="_blank" rel="noreferrer">
              Open in new tab ↗
            </a>
            <button
              type="button"
              className="sitePreviewAction sitePreviewClose"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close preview"
            >
              ✕
            </button>
          </BrowserBar>

          <iframe
            className="sitePreviewFrame"
            src={site.url}
            title={`${site.name} (live)`}
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          />
        </>
      ) : null}
    </dialog>
  );
}
