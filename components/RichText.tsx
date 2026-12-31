import { Fragment } from "react";

// Texte saisi dans l'admin : paragraphes, "## titre", "- liste", "**gras**".
// Tout passe par React, donc aucun HTML saisi n'est interprété.
const inline = (text: string) =>
  text.split(/(\*\*[^*]+\*\*)/).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4
      ? <strong key={index}>{part.slice(2, -2)}</strong>
      : <Fragment key={index}>{part}</Fragment>,
  );

export default function RichText({ text }: { text: string }) {
  const blocks: { kind: "p" | "h" | "ul"; lines: string[] }[] = [];
  let open = false;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) {
      open = false;
      continue;
    }
    const kind = line.startsWith("## ") ? "h" : line.startsWith("- ") ? "ul" : "p";
    const content = kind === "h" ? line.slice(3) : kind === "ul" ? line.slice(2) : line;
    const last = blocks[blocks.length - 1];
    if (open && kind !== "h" && last?.kind === kind) last.lines.push(content);
    else blocks.push({ kind, lines: [content] });
    open = true;
  }
  return (
    <div className="rich-text">
      {blocks.map((block, index) => {
        if (block.kind === "h") return <h2 key={index}>{inline(block.lines[0])}</h2>;
        if (block.kind === "ul") return <ul key={index}>{block.lines.map((line, k) => <li key={k}>{inline(line)}</li>)}</ul>;
        return <p key={index}>{inline(block.lines.join("\n"))}</p>;
      })}
    </div>
  );
}
