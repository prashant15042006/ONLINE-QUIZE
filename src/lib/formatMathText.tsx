import React from "react";
import MathRenderer from "../components/MathRenderer";

/**
 * Renders plain text containing inline ($...$) and block ($$...$$) LaTeX math.
 */
export function renderTextWithMath(text: string): React.ReactNode {
  if (!text) return null;
  const blockParts = text.split(/(\$\$[^$]+\$\$)/g);
  return blockParts.map((part, i) => {
    if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
      return <MathRenderer key={i} math={part.slice(2, -2)} block={true} />;
    }
    const inlineParts = part.split(/(\$[^$\n]+\$)/g);
    return inlineParts.map((ip, j) => {
      if (ip.startsWith("$") && ip.endsWith("$") && ip.length > 2) {
        return <MathRenderer key={`${i}-${j}`} math={ip.slice(1, -1)} block={false} />;
      }
      return <span key={`${i}-${j}`}>{ip}</span>;
    });
  });
}

/**
 * Renders inline Markdown (**bold**, *italic*, `code`) together with KaTeX math ($...$, $$...$$).
 * Matches bold and math delimiters BEFORE single-asterisk italics so Kleene stars like (a+b)*
 * or LaTeX superscripts like $a^*$ never break math rendering.
 */
export function renderRichText(text: string): React.ReactNode {
  if (!text) return null;
  const tokenRegex =
    /(\*\*(?:(?!\*\*).)+\*\*|\$\$[^$]+\$\$|\$[^$\n]+\$|`[^`]+`|(?<=^|\s)\*[^\s*](?:[^*\n]*[^\s*])?\*(?=$|\s|[.,:;!?)]))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-bold text-white">
          {renderTextWithMath(part.slice(2, -2))}
        </strong>
      );
    }
    if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
      return <MathRenderer key={i} math={part.slice(2, -2)} block={true} />;
    }
    if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
      return <MathRenderer key={i} math={part.slice(1, -1)} block={false} />;
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={i} className="bg-slate-800 text-cyan-300 px-1 py-0.5 rounded text-[11px] font-mono">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={i} className="italic text-slate-300">
          {renderTextWithMath(part.slice(1, -1))}
        </em>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function splitTableRow(row: string): string[] {
  return row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

function getColumnAlignments(sepRow: string): Array<"left" | "center" | "right"> {
  return splitTableRow(sepRow).map((cell) => {
    const c = cell.trim();
    if (c.startsWith(":") && c.endsWith(":")) return "center";
    if (c.endsWith(":")) return "right";
    return "left";
  });
}

function renderMarkdownTable(tableRows: string[], key: string): React.ReactNode {
  const isSep = (r: string) => /^[|\s:\-]+$/.test(r) && r.includes("-");
  if (tableRows.length < 2 || !isSep(tableRows[1])) {
    return (
      <React.Fragment key={key}>
        {tableRows.map((r, ri) => (
          <div key={`${key}-tr-${ri}`} className="font-mono text-xs text-cyan-300">
            {r}
          </div>
        ))}
      </React.Fragment>
    );
  }

  const headers = splitTableRow(tableRows[0]);
  const alignments = getColumnAlignments(tableRows[1]);
  const dataRows = tableRows.slice(2).filter((r) => !isSep(r));

  return (
    <div key={key} className="overflow-x-auto my-3 rounded-xl border border-slate-600/80 shadow-md">
      <table className="w-full text-xs sm:text-sm border-collapse">
        <thead>
          <tr className="bg-slate-800/95">
            {headers.map((h, i) => {
              const align = alignments[i] ?? "left";
              const alignCls = align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";
              return (
                <th
                  key={i}
                  className={`px-3.5 py-2.5 ${alignCls} font-bold text-cyan-300 border-b border-r last:border-r-0 border-slate-700`}
                >
                  {renderRichText(h)}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {dataRows.map((row, ri) => {
            const cells = splitTableRow(row);
            return (
              <tr key={ri} className={ri % 2 === 0 ? "bg-slate-900/90" : "bg-slate-950/90"}>
                {headers.map((_, ci) => {
                  const align = alignments[ci] ?? "left";
                  const alignCls = align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";
                  return (
                    <td
                      key={ci}
                      className={`px-3.5 py-2 ${alignCls} text-slate-200 border-b border-r last:border-r-0 border-slate-800 font-medium`}
                    >
                      {renderRichText(cells[ci] ?? "")}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Renders question text supporting inline/block KaTeX math, Markdown tables, fenced code blocks,
 * bold/italic/inline-code, and lists.
 */
export function renderQuestionText(text: string): React.ReactNode {
  if (!text) return null;
  if (!text.includes("\n")) {
    return <>{renderRichText(text)}</>;
  }

  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let tableRows: string[] = [];
  let listItems: { type: "ol" | "ul"; text: string }[] = [];
  let listType: "ol" | "ul" | null = null;
  let codeLines: string[] = [];
  let inCode = false;
  let mathLines: string[] = [];
  let inMath = false;

  const flushList = (key: string) => {
    if (listItems.length === 0) return;
    if (listType === "ol") {
      elements.push(
        <ol key={key} className="list-decimal ml-5 space-y-1 my-1.5">
          {listItems.map((li, i) => (
            <li key={i} className="leading-relaxed">
              {renderRichText(li.text)}
            </li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={key} className="list-disc ml-5 space-y-1 my-1.5">
          {listItems.map((li, i) => (
            <li key={i} className="leading-relaxed">
              {renderRichText(li.text)}
            </li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  const flushCode = (key: string) => {
    if (codeLines.length === 0) {
      inCode = false;
      return;
    }
    elements.push(
      <pre key={key} className="bg-slate-950 border border-slate-700 rounded-xl p-3 my-2 overflow-x-auto text-left">
        <code className="text-cyan-300 text-xs sm:text-[13px] font-mono leading-relaxed">{codeLines.join("\n")}</code>
      </pre>
    );
    codeLines = [];
    inCode = false;
  };

  const flushMath = (key: string) => {
    const raw = mathLines.join("\n").trim();
    if (raw) {
      elements.push(
        <div key={key} className="my-2 overflow-x-auto text-center">
          <MathRenderer math={raw} block={true} />
        </div>
      );
    }
    mathLines = [];
    inMath = false;
  };

  const flushTable = (key: string) => {
    if (tableRows.length === 0) return;
    elements.push(renderMarkdownTable(tableRows, key));
    tableRows = [];
  };

  lines.forEach((line, lIdx) => {
    const key = `qln-${lIdx}`;
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      if (inCode) {
        flushCode(key);
      } else {
        flushList(key);
        flushTable(key);
        inCode = true;
      }
      return;
    }
    if (inCode) {
      codeLines.push(line);
      return;
    }

    if (inMath) {
      if (trimmed.endsWith("$$")) {
        const inner = trimmed.slice(0, -2);
        if (inner) mathLines.push(inner);
        flushMath(key);
      } else {
        mathLines.push(line);
      }
      return;
    }

    if (trimmed.startsWith("$$")) {
      flushList(key);
      flushTable(key);
      if (trimmed.endsWith("$$") && trimmed.length > 4) {
        elements.push(
          <div key={key} className="my-2 overflow-x-auto text-center">
            <MathRenderer math={trimmed.slice(2, -2)} block={true} />
          </div>
        );
      } else {
        inMath = true;
        const after = trimmed.slice(2);
        if (after) mathLines.push(after);
      }
      return;
    }

    if (trimmed.startsWith("|")) {
      flushList(key);
      tableRows.push(trimmed);
      return;
    } else if (tableRows.length > 0) {
      flushTable(key);
    }

    const olMatch = trimmed.match(/^(\d+)\.\s+(.+)/);
    if (olMatch) {
      if (listType === "ul") flushList(key);
      listType = "ol";
      listItems.push({ type: "ol", text: olMatch[2] });
      return;
    }

    if (trimmed.match(/^[-*]\s+/)) {
      if (listType === "ol") flushList(key);
      listType = "ul";
      listItems.push({ type: "ul", text: trimmed.replace(/^[-*]\s+/, "") });
      return;
    }

    if (listItems.length > 0) flushList(key);

    if (trimmed === "") {
      elements.push(<div key={key} className="h-1.5" />);
      return;
    }

    elements.push(
      <div key={key} className="leading-[1.8]">
        {renderRichText(line)}
      </div>
    );
  });

  if (inCode) flushCode("qcode-end");
  if (inMath) flushMath("qmath-end");
  if (listItems.length > 0) flushList("qlist-end");
  if (tableRows.length > 0) flushTable("qtbl-end");

  return <div className="space-y-1">{elements}</div>;
}

/**
 * Renders full multi-line Markdown + KaTeX solution explanations (headings, lists, tables,
 * code blocks, blockquotes, horizontal rules, and display equations).
 */
export function renderFormattedSolution(exp: string): React.ReactNode {
  if (!exp) return null;
  const lines = exp.split("\n");
  const elements: React.ReactNode[] = [];
  let tableRows: string[] = [];
  let listItems: { type: "ol" | "ul"; text: string }[] = [];
  let listType: "ol" | "ul" | null = null;
  let codeLines: string[] = [];
  let inCode = false;

  const flushList = (key: string) => {
    if (listItems.length === 0) return;
    if (listType === "ol") {
      elements.push(
        <ol key={key} className="list-decimal ml-5 space-y-1 my-2">
          {listItems.map((li, i) => (
            <li key={i} className="text-slate-200 leading-relaxed">
              {renderRichText(li.text)}
            </li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={key} className="list-disc ml-5 space-y-1 my-2">
          {listItems.map((li, i) => (
            <li key={i} className="text-slate-200 leading-relaxed">
              {renderRichText(li.text)}
            </li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  const flushCode = (key: string) => {
    if (codeLines.length === 0) return;
    elements.push(
      <pre key={key} className="bg-slate-950 border border-slate-700 rounded-xl p-3 my-2 overflow-x-auto">
        <code className="text-cyan-300 text-[11px] font-mono leading-relaxed">{codeLines.join("\n")}</code>
      </pre>
    );
    codeLines = [];
    inCode = false;
  };

  const flushTable = (key: string) => {
    if (tableRows.length === 0) return;
    elements.push(renderMarkdownTable(tableRows, key));
    tableRows = [];
  };

  lines.forEach((line, lIdx) => {
    const key = `ln-${lIdx}`;
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      if (inCode) {
        flushCode(key);
      } else {
        flushList(key);
        flushTable(key);
        inCode = true;
      }
      return;
    }
    if (inCode) {
      codeLines.push(line);
      return;
    }

    if (trimmed.startsWith("|")) {
      flushList(key);
      tableRows.push(trimmed);
      return;
    } else if (tableRows.length > 0) {
      flushTable(key);
    }

    if (trimmed.match(/^[-*_]{3,}$/)) {
      flushList(key);
      elements.push(<hr key={key} className="border-slate-700 my-3" />);
      return;
    }

    if (trimmed.startsWith("#### ")) {
      flushList(key);
      elements.push(
        <h6 key={key} className="font-bold text-cyan-300 mt-3 mb-1 text-xs">
          {renderRichText(trimmed.slice(5))}
        </h6>
      );
      return;
    }
    if (trimmed.startsWith("### ")) {
      flushList(key);
      elements.push(
        <h5 key={key} className="font-bold text-emerald-400 mt-4 mb-1.5 text-sm border-b border-emerald-500/20 pb-1">
          {renderRichText(trimmed.slice(4))}
        </h5>
      );
      return;
    }
    if (trimmed.startsWith("## ")) {
      flushList(key);
      elements.push(
        <h4 key={key} className="font-extrabold text-cyan-400 mt-4 mb-1.5 text-base">
          {renderRichText(trimmed.slice(3))}
        </h4>
      );
      return;
    }
    if (trimmed.startsWith("# ")) {
      flushList(key);
      elements.push(
        <h3 key={key} className="font-extrabold text-white mt-4 mb-2 text-base">
          {renderRichText(trimmed.slice(2))}
        </h3>
      );
      return;
    }

    const olMatch = trimmed.match(/^(\d+)\.\s+(.+)/);
    if (olMatch) {
      if (listType === "ul") flushList(key);
      listType = "ol";
      listItems.push({ type: "ol", text: olMatch[2] });
      return;
    }

    if (trimmed.match(/^[-*]\s+/)) {
      if (listType === "ol") flushList(key);
      listType = "ul";
      listItems.push({ type: "ul", text: trimmed.replace(/^[-*]\s+/, "") });
      return;
    }

    if (listItems.length > 0) flushList(key);

    if (trimmed.startsWith("> ")) {
      elements.push(
        <blockquote key={key} className="border-l-2 border-cyan-500/60 pl-3 py-1 my-1.5 text-slate-300 bg-cyan-500/5 rounded-r-lg">
          {renderRichText(trimmed.slice(2))}
        </blockquote>
      );
      return;
    }

    if (trimmed.startsWith("$$") && trimmed.endsWith("$$") && trimmed.length > 4) {
      elements.push(
        <div key={key} className="my-3 overflow-x-auto bg-slate-950/60 border border-slate-700/60 rounded-xl px-4 py-3 text-center">
          <MathRenderer math={trimmed.slice(2, -2)} block={true} />
        </div>
      );
      return;
    }

    if (trimmed === "") {
      elements.push(<div key={key} className="h-2" />);
      return;
    }

    elements.push(
      <p key={key} className="text-slate-200 leading-relaxed">
        {renderRichText(line)}
      </p>
    );
  });

  if (inCode) flushCode("code-end");
  if (listItems.length > 0) flushList("list-end");
  if (tableRows.length > 0) flushTable("tbl-end");

  return <div className="space-y-1.5 text-xs">{elements}</div>;
}
