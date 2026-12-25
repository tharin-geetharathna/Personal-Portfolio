import { profile } from "@/lib/portfolio";

export function SocialLinks() {
  return (
    <ul className="social-links" aria-label="Social profiles">
      <li>
        <a className="social-link" href={profile.github} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.25.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1.01 1.72 2.65 1.22 3.29.93.1-.73.39-1.23.71-1.52-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.09-1.15 3.09-1.15.62 1.55.23 2.7.11 2.98.73.79 1.17 1.79 1.17 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.09v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
          </svg>
          GitHub
        </a>
      </li>
      <li>
        <a className="social-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.45 2H3.55C2.7 2 2 2.68 2 3.51v16.98C2 21.32 2.7 22 3.55 22h16.9c.85 0 1.55-.68 1.55-1.51V3.51C22 2.68 21.3 2 20.45 2ZM7.93 18.72H4.97V9.18h2.96v9.54ZM6.45 7.88a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.28 10.84h-2.96v-4.64c0-1.1-.02-2.53-1.54-2.53-1.55 0-1.78 1.21-1.78 2.45v4.72H9.49V9.18h2.84v1.3h.04a3.11 3.11 0 0 1 2.8-1.54c3 0 3.56 1.97 3.56 4.54v5.24Z" />
          </svg>
          LinkedIn
        </a>
      </li>
    </ul>
  );
}
