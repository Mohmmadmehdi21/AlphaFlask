import React from "react";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

// Helper to safely parse and render inline markdown elements into React nodes
export function renderInline(text: string): React.ReactNode[] {
  // Regex matches:
  // 1. Bold italic: ***text*** or ___text___
  // 2. Bold: **text** or __text__
  // 3. Italic: *text* or _text_
  // 4. Inline code: `text`
  // 5. Links: [label](url)
  const tokenRegex = /(\*\*\*[\s\S]+?\*\*\*|___[\s\S]+?___|\*\*[\s\S]+?\*\*|__[\s\S]+?__|\*[^\s*][^*]*\*|_[^\s_][^_]*_|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

  const parts = text.split(tokenRegex);

  return parts.map((part, index) => {
    if (!part) return null;

    // Bold + Italic (***text*** or ___text___)
    if (
      (part.startsWith("***") && part.endsWith("***") && part.length >= 6) ||
      (part.startsWith("___") && part.endsWith("___") && part.length >= 6)
    ) {
      const inner = part.slice(3, -3);
      return (
        <strong key={index} className="font-bold text-charcoal">
          <em className="italic">{renderInline(inner)}</em>
        </strong>
      );
    }

    // Bold (**text** or __text__)
    if (
      (part.startsWith("**") && part.endsWith("**") && part.length >= 4) ||
      (part.startsWith("__") && part.endsWith("__") && part.length >= 4)
    ) {
      const inner = part.slice(2, -2);
      return (
        <strong key={index} className="font-bold text-charcoal">
          {renderInline(inner)}
        </strong>
      );
    }

    // Italic (*text* or _text_)
    if (
      (part.startsWith("*") && part.endsWith("*") && part.length >= 2) ||
      (part.startsWith("_") && part.endsWith("_") && part.length >= 2)
    ) {
      const inner = part.slice(1, -1);
      return (
        <em key={index} className="italic">
          {renderInline(inner)}
        </em>
      );
    }

    // Inline code (`text`)
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      const inner = part.slice(1, -1);
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 rounded bg-beige-light font-mono text-sm text-forest"
        >
          {inner}
        </code>
      );
    }

    // Link [label](url)
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, url] = linkMatch;
      const isExternal = url.startsWith("http://") || url.startsWith("https://");
      return (
        <a
          key={index}
          href={url}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-forest underline underline-offset-2 hover:text-sage font-medium transition-colors"
        >
          {renderInline(label)}
        </a>
      );
    }

    // Normal plain text
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

interface Block {
  type: "heading" | "paragraph" | "ordered-list" | "unordered-list" | "blockquote" | "code";
  level?: number;
  items?: string[];
  content?: string;
  language?: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
  className = "",
}) => {
  if (!content) return null;

  // Normalize line breaks
  const normalized = content.replace(/\r\n/g, "\n");
  const rawLines = normalized.split("\n");

  const blocks: Block[] = [];
  let inCodeBlock = false;
  let codeContent = "";
  let codeLanguage = "";

  let currentList: { type: "ordered-list" | "unordered-list"; items: string[] } | null = null;
  let currentParagraphLines: string[] = [];

  const flushParagraph = () => {
    if (currentParagraphLines.length > 0) {
      blocks.push({
        type: "paragraph",
        content: currentParagraphLines.join(" ").trim(),
      });
      currentParagraphLines = [];
    }
  };

  const flushList = () => {
    if (currentList) {
      blocks.push({
        type: currentList.type,
        items: [...currentList.items],
      });
      currentList = null;
    }
  };

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];
    const trimmed = line.trim();

    // Code block toggle
    if (trimmed.startsWith("```")) {
      if (inCodeBlock) {
        blocks.push({
          type: "code",
          content: codeContent.trimEnd(),
          language: codeLanguage,
        });
        codeContent = "";
        codeLanguage = "";
        inCodeBlock = false;
      } else {
        flushParagraph();
        flushList();
        inCodeBlock = true;
        codeLanguage = trimmed.slice(3).trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeContent += (codeContent ? "\n" : "") + line;
      continue;
    }

    // Blank line
    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }

    // Headings: #, ##, ###, ####, #####, ######
    const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      flushParagraph();
      flushList();
      const level = headingMatch[1].length;
      blocks.push({
        type: "heading",
        level,
        content: headingMatch[2].trim(),
      });
      continue;
    }

    // Blockquote: >
    if (trimmed.startsWith(">")) {
      flushParagraph();
      flushList();
      const quoteText = trimmed.replace(/^>\s*/, "");
      blocks.push({
        type: "blockquote",
        content: quoteText,
      });
      continue;
    }

    // Ordered list: 1. , 2. , etc.
    const orderedMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (orderedMatch) {
      flushParagraph();
      if (!currentList || currentList.type !== "ordered-list") {
        flushList();
        currentList = { type: "ordered-list", items: [] };
      }
      currentList.items.push(orderedMatch[2].trim());
      continue;
    }

    // Unordered list: - or *
    const unorderedMatch = trimmed.match(/^[-*]\s+(.*)$/);
    if (unorderedMatch) {
      flushParagraph();
      if (!currentList || currentList.type !== "unordered-list") {
        flushList();
        currentList = { type: "unordered-list", items: [] };
      }
      currentList.items.push(unorderedMatch[1].trim());
      continue;
    }

    // Normal text inside paragraph
    if (currentList) {
      flushList();
    }
    currentParagraphLines.push(trimmed);
  }

  // Flush remaining buffers
  flushParagraph();
  flushList();
  if (inCodeBlock && codeContent) {
    blocks.push({
      type: "code",
      content: codeContent.trimEnd(),
      language: codeLanguage,
    });
  }

  return (
    <div className={className}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading": {
            const headingContent = renderInline(block.content || "");
            // Article title is h1, so markdown headings follow sensible document hierarchy:
            // level 1 -> h2, level 2 -> h2, level 3 -> h3, level 4 -> h4
            if (block.level === 1 || block.level === 2) {
              return (
                <h2
                  key={index}
                  className="text-2xl sm:text-3xl font-bold text-charcoal tracking-tight mt-10 mb-4 first:mt-0"
                >
                  {headingContent}
                </h2>
              );
            }
            if (block.level === 3) {
              return (
                <h3
                  key={index}
                  className="text-xl sm:text-2xl font-bold text-charcoal tracking-tight mt-8 mb-4 first:mt-0"
                >
                  {headingContent}
                </h3>
              );
            }
            return (
              <h4
                key={index}
                className="text-lg sm:text-xl font-bold text-charcoal tracking-tight mt-6 mb-3 first:mt-0"
              >
                {headingContent}
              </h4>
            );
          }

          case "paragraph":
            return (
              <p
                key={index}
                className="text-muted-grey text-base sm:text-lg leading-relaxed mb-6 last:mb-0"
              >
                {renderInline(block.content || "")}
              </p>
            );

          case "ordered-list":
            return (
              <ol
                key={index}
                className="list-decimal list-outside pl-6 space-y-3 mb-6 text-muted-grey text-base sm:text-lg leading-relaxed"
              >
                {block.items?.map((item, itemIdx) => (
                  <li key={itemIdx} className="pl-1">
                    {renderInline(item)}
                  </li>
                ))}
              </ol>
            );

          case "unordered-list":
            return (
              <ul
                key={index}
                className="list-disc list-outside pl-6 space-y-3 mb-6 text-muted-grey text-base sm:text-lg leading-relaxed"
              >
                {block.items?.map((item, itemIdx) => (
                  <li key={itemIdx} className="pl-1">
                    {renderInline(item)}
                  </li>
                ))}
              </ul>
            );

          case "blockquote":
            return (
              <blockquote
                key={index}
                className="border-l-4 border-forest/30 pl-4 py-1 italic my-6 text-muted-grey text-base sm:text-lg"
              >
                {renderInline(block.content || "")}
              </blockquote>
            );

          case "code":
            return (
              <pre
                key={index}
                className="p-4 rounded-xl bg-charcoal text-ivory text-sm font-mono overflow-x-auto my-6"
              >
                <code>{block.content}</code>
              </pre>
            );

          default:
            return null;
        }
      })}
    </div>
  );
};
