"use client";

import { usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    datareporter?: { render: () => void };
  }
}

type DatareporterEmbedProps = {
  containerId: string;
  fallbackSrc: string;
  fallbackTitle: string;
  className?: string;
};

export default function DatareporterEmbed({
  containerId,
  fallbackSrc,
  fallbackTitle,
  className,
}: DatareporterEmbedProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const [showFallback, setShowFallback] = useState(false);
  const renderKey = `${locale}:${pathname}`;

  useEffect(() => {
    const normalizeStyles = (root: HTMLElement) => {
      root.style.setProperty("overflow", "visible", "important");
      root.style.setProperty("overflow-y", "visible", "important");
      root.style.setProperty("overflow-x", "visible", "important");
      root.style.setProperty("height", "auto", "important");
      root.style.setProperty("max-height", "none", "important");

      const elements = root.querySelectorAll<HTMLElement>("*");
      elements.forEach((el) => {
        const inlineStyle = el.getAttribute("style") || "";
        if (inlineStyle.includes("overflow")) {
          el.style.setProperty("overflow", "visible", "important");
          el.style.setProperty("overflow-y", "visible", "important");
          el.style.setProperty("overflow-x", "visible", "important");
        }
        if (inlineStyle.includes("height")) {
          el.style.setProperty("height", "auto", "important");
          el.style.setProperty("max-height", "none", "important");
        }
      });
    };

    const resetId = window.setTimeout(() => {
      setShowFallback(false);
    }, 0);

    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = "";
      normalizeStyles(container);
    }

    const runRender = () => {
      if (window.datareporter?.render) {
        window.datareporter.render();
      }
    };

    runRender();
    const retryFast = window.setTimeout(runRender, 150);
    const retrySlow = window.setTimeout(runRender, 450);
    const normalizeFast = window.setTimeout(() => {
      const target = document.getElementById(containerId);
      if (target) normalizeStyles(target);
    }, 200);
    const normalizeSlow = window.setTimeout(() => {
      const target = document.getElementById(containerId);
      if (target) normalizeStyles(target);
    }, 700);

    let observer: MutationObserver | null = null;
    const targetForObserver = document.getElementById(containerId);
    if (targetForObserver) {
      observer = new MutationObserver(() => {
        normalizeStyles(targetForObserver);
      });
      observer.observe(targetForObserver, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["style"],
      });
    }

    const fallbackTimeout = window.setTimeout(() => {
      const target = document.getElementById(containerId);
      const hasContent = !!target && target.childNodes.length > 0;
      if (!hasContent) {
        setShowFallback(true);
      }
    }, 1200);

    return () => {
      window.clearTimeout(resetId);
      window.clearTimeout(retryFast);
      window.clearTimeout(retrySlow);
      window.clearTimeout(normalizeFast);
      window.clearTimeout(normalizeSlow);
      window.clearTimeout(fallbackTimeout);
      observer?.disconnect();
    };
  }, [containerId, pathname, locale]);

  return (
    <>
      <div key={renderKey} id={containerId} className={className} />
      {showFallback && (
        <iframe
          title={fallbackTitle}
          width="100%"
          frameBorder="0"
          style={{ minHeight: "70vh", border: 0 }}
          src={fallbackSrc}
        />
      )}
    </>
  );
}
