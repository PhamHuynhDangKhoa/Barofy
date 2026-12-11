export interface MarkdownSegment {
  text: string;
  bold: boolean;
}

export interface MarkdownLine {
  type: "blank" | "bullet" | "paragraph";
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
      return { type: "blank", segments: [] };
    }

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      return { type: "bullet", segments: parseInlineBold(trimmed.slice(2)) };
    }

    return { type: "paragraph", segments: parseInlineBold(trimmed) };
  });
}
