import type { JSX } from "react";

/**
 * Footer: copyright and a way back to the top of the page.
 */
export default function Footer(): JSX.Element {
  return (
    <footer className="site-footer wrap">
      <p>© 2026 Ruchita Potamsetti</p>
      <a href="#top" className="btn btn-ghost btn-small">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
        Back to top
      </a>
    </footer>
  );
}
