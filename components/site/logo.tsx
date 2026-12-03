// The W3Pulse mark: a speech bubble with a W cut out of it, for the comment
// that turns into a conversation.
const BUBBLE =
  "M16 6H48A12 12 0 0 1 60 18V38A12 12 0 0 1 48 50H26L14 60V50A12 12 0 0 1 4 38V18A12 12 0 0 1 16 6Z";
const W =
  "M14 16H19.5L24 32L29 16H35L40 32L44.5 16H50L43 40H37.5L32 23.5L26.5 40H21Z";

export const LOGO_PATH = `${BUBBLE}${W}`;
export const LOGO_VIEWBOX = "2 4 60 58";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path fillRule="evenodd" d={LOGO_PATH} />
    </svg>
  );
}
