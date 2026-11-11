/* The right arrow as an icon. The "→" character is not in the site fonts, so every phone and browser drew it
   with its own fallback font. This draws one arrow everywhere, sized and placed like the desktop one, and it
   scales with the text size. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block w-[0.8em] h-[0.6em] align-[0.03em] ${className}`}
    >
      <path d="M1.5 6h13M10.5 2l4 4-4 4" />
    </svg>
  );
}

/* Link text followed by the arrow. The arrow never wraps to a line of its own: it stays with the last word. */
export function ArrowLabel({ children }: { children: string }) {
  const cut = children.lastIndexOf(" ") + 1;
  return (
    <span>
      {children.slice(0, cut)}
      <span className="whitespace-nowrap">
        {children.slice(cut)}
        <Arrow className="ml-[0.36em]" />
      </span>
    </span>
  );
}
