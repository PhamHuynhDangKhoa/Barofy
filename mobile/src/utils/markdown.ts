export interface MarkdownSegment {
  text: string;
  bold: boolean;
}

export interface MarkdownLine {
  type: "blank" | "bullet" | "paragraph";
  level: number;
  segments: MarkdownSegment[];
}

function parseInlineBold(text: string): MarkdownSegment[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return { text: part.slice(2, -2), bold: true };
    }
    return { text: part, bold: false };
  });
}

export function parseMarkdown(content: string): MarkdownLine[] {
  return content.split("\n").map((rawLine) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      return { type: "blank", level: 0, segments: [] };
    }

    const leadingSpaces = rawLine.match(/^(\s*)/)?.[1].length ?? 0;
    const level = Math.min(Math.floor(leadingSpaces / 2), 3);

    if (/^[-*+]\s+/.test(trimmed)) {
      const bulletContent = trimmed.replace(/^[-*+]\s+/, "");
      return { type: "bullet", level, segments: parseInlineBold(bulletContent) };
    }

    return { type: "paragraph", level: 0, segments: parseInlineBold(trimmed) };
  });
}
