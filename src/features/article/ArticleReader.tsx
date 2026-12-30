"use client";

import { useEffect, useState, type ReactNode } from "react";
import ArticleShare from "./ArticleShare";
import ReadingProgress from "./ReadingProgress";

const MIN_FONT_SIZE = 16;
const MAX_FONT_SIZE = 28;
const DEFAULT_FONT_SIZE = 20;
const FONT_STEP = 2;
const FONT_STORAGE_KEY = "ktn-article-font-size";

type ArticleReaderProps = {
  articleId: string;
  title: string;
  children: ReactNode;
};

export default function ArticleReader({
  title,
  children,
}: ArticleReaderProps) {
  const [fontSize, setFontSize] = useState(DEFAULT_FONT_SIZE);

  useEffect(() => {
    const savedSize = Number(localStorage.getItem(FONT_STORAGE_KEY));
    if (savedSize >= MIN_FONT_SIZE && savedSize <= MAX_FONT_SIZE) {
      setFontSize(savedSize);
    }
  }, []);

  const updateFontSize = (nextSize: number) => {
    const clamped = Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, nextSize));
    setFontSize(clamped);
    localStorage.setItem(FONT_STORAGE_KEY, String(clamped));
  };

  return (
    <div className="space-y-6">
      <ReadingProgress />
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-gray-200 py-3 dark:border-[#2c3440]">
        <ArticleShare title={title} />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => updateFontSize(fontSize - FONT_STEP)}
            disabled={fontSize <= MIN_FONT_SIZE}
            aria-label="Decrease text size"
            className="inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white px-3 text-sm font-semibold text-[#1D2229] transition hover:border-[#085c9c] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#2c3440] dark:bg-[#1f252e] dark:text-[#f3f4f6]"
          >
            A-
          </button>
          <button
            type="button"
            onClick={() => updateFontSize(fontSize + FONT_STEP)}
            disabled={fontSize >= MAX_FONT_SIZE}
            aria-label="Increase text size"
            className="inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white px-3 text-base font-semibold text-[#1D2229] transition hover:border-[#085c9c] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#2c3440] dark:bg-[#1f252e] dark:text-[#f3f4f6]"
          >
            A+
          </button>
        </div>
      </div>

      <div
        className="article-readable-body"
        style={{ ["--article-font-size" as string]: `${fontSize}px` }}
      >
        {children}
      </div>
    </div>
  );
}
