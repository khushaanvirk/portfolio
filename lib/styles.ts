// Shared class strings. Motion follows Emil Kowalski's rules: name the
// property, keep frequent hovers short, use `ease` for colour, a strong
// ease-out (the `ease-out` token in globals.css) for things that appear.

/** Colour change on hover or when another row is hovered. Seen often, so 150ms. */
export const colorFade = "transition-colors duration-150 ease-[ease]";

/** An underlined text link. */
export const linkClass = `underline decoration-[#4A4A4D] underline-offset-4 hover:text-white ${colorFade}`;

/** A grey link with no underline, such as "Back". */
export const quietLinkClass = `inline-flex min-h-11 items-center text-secondary hover:text-white ${colorFade}`;

/**
 * Page entrance, played once per visit. Each block fades up 8px out of a 4px
 * blur, 60ms after the one above it. Reduced motion keeps the fade only.
 */
export const enter = [
  "animate-enter",
  "animate-enter [animation-delay:60ms]",
  "animate-enter [animation-delay:120ms]",
  "animate-enter [animation-delay:180ms]",
  "animate-enter [animation-delay:240ms]",
  "animate-enter [animation-delay:300ms]",
] as const;
