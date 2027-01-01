"use client";

import { isValidElement, useRef, useState, type ReactNode } from "react";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement(node)) {
    return textOf((node.props as { children?: ReactNode }).children);
  }
  return "";
}

function languageOf(children: ReactNode): string {
  if (!isValidElement(children)) return "command";
  const className = (children.props as { className?: string }).className ?? "";
  const match = className.match(/language-([\w-]+)/);
  return match?.[1] ?? "command";
}

export function DocsCodeBlock({ children }: { children?: ReactNode }) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const language = languageOf(children);

  const copy = async () => {
    const text = preRef.current?.innerText ?? textOf(children);
    if (!text || !navigator.clipboard) return;
    await navigator.clipboard.writeText(text.replace(/\n$/, ""));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="docs-code not-prose">
      <div className="docs-code-bar">
        <span>{language}</span>
        <button
          type="button"
          onClick={copy}
          className="rounded-md px-2 py-0.5 text-[11px] tracking-normal text-muted-foreground normal-case transition-colors hover:bg-muted hover:text-foreground"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre ref={preRef}>{children}</pre>
    </div>
  );
}
