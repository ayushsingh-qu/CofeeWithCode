import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

const CodeBlock = ({ language, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 rounded-xl border border-(--base-border) bg-[#0a0d14] overflow-hidden text-xs font-mono shadow-sm">
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#121622] border-b border-(--base-border) text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-rose-500/60 inline-block" />
            <span className="w-2 h-2 rounded-full bg-amber-500/60 inline-block" />
            <span className="w-2 h-2 rounded-full bg-emerald-500/60 inline-block" />
          </div>
          <span className="text-[11px] uppercase tracking-wider text-orange-400 font-semibold ml-1">
            {language || "code"}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2 py-0.5 rounded text-slate-400 hover:text-white hover:bg-slate-800/60 transition text-[11px]"
        >
          {copied ? (
            <>
              <Check size={12} className="text-emerald-400" />
              <span className="text-emerald-400 font-medium">Copied</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-slate-200 leading-relaxed no-scrollbar whitespace-pre selection:bg-orange-500/30">
        {code}
      </pre>
    </div>
  );
};

// Render inline Markdown formatting: `code`, **bold**, *italic*
const formatInline = (text) => {
  if (!text) return text;

  // Split tokens for `code`, **bold**, *italic*
  // Match `code` OR **bold** OR *italic*
  const regex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(regex);

  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-[#161d2d] text-orange-300 font-mono text-xs border border-slate-700/50"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={i} className="italic text-slate-300">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
};

const TableBlock = ({ rows }) => {
  if (!rows || rows.length < 2) return null;

  // First row is header, second row is separator (|---|---|), rest are body
  const headerCols = rows[0]
    .split("|")
    .map((c) => c.trim())
    .filter(Boolean);

  const bodyRows = rows.slice(2).map((row) =>
    row
      .split("|")
      .map((c) => c.trim())
      .filter(Boolean)
  );

  return (
    <div className="my-3 overflow-x-auto rounded-xl border border-(--base-border) no-scrollbar">
      <table className="w-full text-xs text-left text-slate-300 border-collapse">
        <thead className="bg-[#121622] text-white border-b border-(--base-border)">
          <tr>
            {headerCols.map((col, idx) => (
              <th key={idx} className="p-2.5 font-semibold text-orange-300">
                {formatInline(col)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-(--base-border) bg-[#0c101a]">
          {bodyRows.map((r, rIdx) => (
            <tr key={rIdx} className="hover:bg-slate-800/30 transition">
              {r.map((cell, cIdx) => (
                <td key={cIdx} className="p-2.5">
                  {formatInline(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const AiMessageFormatter = ({ content }) => {
  if (!content) return null;

  // 1. Split code blocks (```lang\n...```) from markdown prose
  const chunks = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2 text-xs sm:text-sm leading-relaxed text-slate-200">
      {chunks.map((chunk, chunkIdx) => {
        // If code block
        if (chunk.startsWith("```") && chunk.endsWith("```")) {
          const firstBreak = chunk.indexOf("\n");
          const language = chunk.slice(3, firstBreak).trim() || "code";
          const code = chunk.slice(firstBreak + 1, -3);
          return <CodeBlock key={chunkIdx} language={language} code={code} />;
        }

        // Process markdown lines
        const lines = chunk.split("\n");
        const elements = [];
        let tableBuffer = [];

        const flushTable = (k) => {
          if (tableBuffer.length > 0) {
            elements.push(<TableBlock key={`table-${k}`} rows={[...tableBuffer]} />);
            tableBuffer = [];
          }
        };

        for (let i = 0; i < lines.length; i++) {
          const line = lines[i];
          const trimmed = line.trim();

          // Check if table line
          if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
            tableBuffer.push(trimmed);
            continue;
          } else {
            flushTable(i);
          }

          if (!trimmed) {
            elements.push(<div key={`sp-${i}`} className="h-2" />);
            continue;
          }

          // Headers
          if (trimmed.startsWith("### ")) {
            elements.push(
              <h3 key={i} className="text-sm font-bold text-orange-400 mt-3 mb-1">
                {formatInline(trimmed.slice(4))}
              </h3>
            );
            continue;
          }
          if (trimmed.startsWith("## ")) {
            elements.push(
              <h2 key={i} className="text-base font-bold text-white mt-4 mb-1.5 pb-1 border-b border-slate-700/40">
                {formatInline(trimmed.slice(3))}
              </h2>
            );
            continue;
          }
          if (trimmed.startsWith("# ")) {
            elements.push(
              <h1 key={i} className="text-lg font-bold text-white mt-4 mb-2 pb-1 border-b border-slate-700/60">
                {formatInline(trimmed.slice(2))}
              </h1>
            );
            continue;
          }

          // Horizontal rule
          if (trimmed === "---" || trimmed === "***") {
            elements.push(<hr key={i} className="border-(--base-border) my-3" />);
            continue;
          }

          // Blockquote
          if (trimmed.startsWith("> ")) {
            elements.push(
              <div
                key={i}
                className="my-1.5 pl-3 border-l-2 border-orange-500/70 bg-orange-500/5 py-1 rounded-r text-slate-300 text-xs italic"
              >
                {formatInline(trimmed.slice(2))}
              </div>
            );
            continue;
          }

          // Bullet points
          if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
            elements.push(
              <div key={i} className="flex items-start gap-2 my-1 pl-1">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 shrink-0" />
                <div className="flex-1 text-slate-200">{formatInline(trimmed.slice(2))}</div>
              </div>
            );
            continue;
          }

          // Numbered list
          const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
          if (numMatch) {
            elements.push(
              <div key={i} className="flex items-start gap-2 my-1 pl-1">
                <span className="text-[11px] font-mono text-orange-400 font-semibold bg-orange-500/10 px-1 rounded shrink-0 mt-0.5">
                  {numMatch[1]}.
                </span>
                <div className="flex-1 text-slate-200">{formatInline(numMatch[2])}</div>
              </div>
            );
            continue;
          }

          // Regular paragraph
          elements.push(
            <p key={i} className="leading-relaxed">
              {formatInline(line)}
            </p>
          );
        }

        flushTable("end");

        return <div key={chunkIdx} className="space-y-1">{elements}</div>;
      })}
    </div>
  );
};

export default AiMessageFormatter;
