import { IPolicyTextProps } from "./policy-text.interface";

// Matches [label](url) or **bold**. Group 1/2 are a link's label and url,
// group 3 is bold text.
const INLINE_PATTERN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

export default function PolicyText(props: IPolicyTextProps) {
  const { text } = props;

  const nodes = [];
  let cursor = 0;
  for (const match of text.matchAll(INLINE_PATTERN)) {
    const [whole, label, href, bold] = match;
    // Only off-site links open in a new tab.
    const isExternal = /^https?:/.test(href ?? "");
    if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
    nodes.push(
      bold ? (
        <strong
          key={match.index}
          className="font-semibold text-white-secondary"
        >
          {bold}
        </strong>
      ) : (
        <a
          key={match.index}
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-white-secondary underline decoration-primary decoration-2 underline-offset-4"
        >
          {label}
        </a>
      ),
    );
    cursor = match.index + whole.length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));

  return <>{nodes}</>;
}
