"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  // The browser no longer knows HOW to clean text. It just ASKS the backend to.
  async function handleTidy() {
    setLoading(true);
    setCopied(false);
    // Send the messy text to our endpoint and wait for the clean version back.
    const res = await fetch("/api/tidy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: input }),
    });
    const data = await res.json();
    setOutput(data.cleaned);
    setLoading(false);
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(output);
    setCopied(true);
  }

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-2xl flex flex-col gap-6">
        <header className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            tidy
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Paste messy dictated notes. Get a clean version back.
          </p>
        </header>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste your messy text here..."
          rows={8}
          className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-4 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-500"
        />

        <button
          onClick={handleTidy}
          disabled={loading}
          className="self-start rounded-lg bg-zinc-900 dark:bg-zinc-100 px-5 py-2.5 font-medium text-white dark:text-zinc-900 hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? "Tidying..." : "Tidy it"}
        </button>

        {output && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Cleaned
              </span>
              <button
                onClick={handleCopy}
                className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="w-full whitespace-pre-wrap rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 font-sans text-zinc-900 dark:text-zinc-100">
              {output}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
