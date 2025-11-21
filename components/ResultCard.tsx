/**
 * Presentational component for displaying improved resume bullets and summary
 * Includes copy-to-clipboard functionality with visual feedback
 */

"use client";

import { useState } from "react";

type ResultCardProps = {
  title: string;
  content: string;
};

export default function ResultCard({ title, content }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy text:", error);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <button
          onClick={handleCopy}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors duration-150 min-w-[80px]"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
        {content}
      </p>
    </div>
  );
}

