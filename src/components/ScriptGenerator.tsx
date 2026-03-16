"use client";

import { useState } from "react";
import { generateScript } from "@/lib/cart";

export default function ScriptGenerator({
  pluginNames,
}: {
  pluginNames: string[];
}) {
  const [copied, setCopied] = useState(false);
  const script = generateScript(pluginNames);

  if (!script) return null;

  async function handleCopy() {
    await navigator.clipboard.writeText(script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="rounded-lg border border-gray-800 bg-gray-900 p-5" aria-label="Install script">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-100">Install Script</h2>
        <button
          onClick={handleCopy}
          aria-label={copied ? "Copied to clipboard" : "Copy install script to clipboard"}
          className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {copied ? "Copied!" : "Copy to clipboard"}
        </button>
      </div>
      <pre className="overflow-x-auto rounded-md bg-gray-950 p-4 text-sm text-green-400">
        {script}
      </pre>
    </section>
  );
}
