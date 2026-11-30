// Playfair's "&" (upright and italic) is a decorative glyph that doesn't read
// as an ampersand. In display headings, draw it in Inter instead.
export function Amp({ text }: { text: string }) {
  const parts = text.split(" & ");
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {/* The no-break space keeps "&" on the line with the next word. */}
          {i > 0 && (
            <>
              {" "}
              <span className="font-body font-semibold">&amp;</span>
              {" "}
            </>
          )}
          {part}
        </span>
      ))}
    </>
  );
}
