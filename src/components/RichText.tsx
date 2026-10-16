/** Renders a string where `**text**` segments become gradient-highlighted bold spans. */
export function RichText({ text }: { text: string }) {
  const parts = text.split("**");
  return (
    <>
      {parts.map((part, i) =>
        part === "" ? null : i % 2 === 1 ? (
          <b key={i} className="grad-text font-semibold">
            {part}
          </b>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
