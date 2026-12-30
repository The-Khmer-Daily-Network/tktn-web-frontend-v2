"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Facebook,
  Link2,
  Linkedin,
  Mail,
  Share2,
  X,
} from "lucide-react";
import { getPublicShareUrl } from "@/utils/articleUrl";

type ArticleShareProps = {
  title: string;
};

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21.8 4.3 18.7 19c-.2 1-1 1.3-1.9.8l-5.2-3.8-2.5 2.4c-.3.3-.5.5-1 .5l.4-5.3 9.6-8.7c.4-.4-.1-.6-.6-.2L6.2 12.3 1.1 10.7c-1.1-.3-1.1-1.1.2-1.6L20.4 3c.9-.3 1.7.2 1.4 1.3Z" />
    </svg>
  );
}

export default function ArticleShare({ title }: ArticleShareProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const getShareData = () => {
    const url = getPublicShareUrl(window.location.href);
    return { url, title };
  };

  const openShareWindow = (shareUrl: string) => {
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=640,height=640");
  };

  const copyLink = async () => {
    const url = getPublicShareUrl(window.location.href);
    let copiedOk = false;

    try {
      await navigator.clipboard.writeText(url);
      copiedOk = true;
    } catch {
      const input = document.createElement("textarea");
      input.value = url;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      copiedOk = document.execCommand("copy");
      input.remove();
    }

    if (!copiedOk) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const shareItems = [
    {
      label: "Share on Facebook",
      icon: Facebook,
      onClick: () => {
        const { url } = getShareData();
        openShareWindow(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        );
      },
    },
    {
      label: "Share on X",
      icon: X,
      onClick: () => {
        const { url, title: shareTitle } = getShareData();
        openShareWindow(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(shareTitle)}`,
        );
      },
    },
    {
      label: "Share on LinkedIn",
      icon: Linkedin,
      onClick: () => {
        const { url } = getShareData();
        openShareWindow(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        );
      },
    },
    {
      label: "Share on Telegram",
      icon: TelegramIcon,
      onClick: () => {
        const { url, title: shareTitle } = getShareData();
        openShareWindow(
          `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(shareTitle)}`,
        );
      },
    },
    {
      label: "Share by email",
      icon: Mail,
      onClick: () => {
        const { url, title: shareTitle } = getShareData();
        window.location.href = `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(url)}`;
      },
    },
  ];

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Share this article"
        className="group inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#1D2229] dark:text-[#f3f4f6]"
      >
        <span>Share To:</span>
        <span
          className={`share-trigger-icon inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
            open ? "is-open" : ""
          }`}
        >
          <Share2 className="h-4 w-4" />
        </span>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-30 mt-2 flex items-center gap-2 rounded-xl bg-[#3a3f47] px-3 py-2 shadow-lg">
          {shareItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                aria-label={item.label}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#5b616b] text-white transition hover:bg-[#085c9c]"
              >
                <Icon className="h-4 w-4" />
              </button>
            );
          })}
          <button
            type="button"
            onClick={copyLink}
            aria-label={copied ? "Link copied" : "Copy article link"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#5b616b] text-white transition hover:bg-[#085c9c]"
          >
            {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
          </button>
        </div>
      )}
    </div>
  );
}
