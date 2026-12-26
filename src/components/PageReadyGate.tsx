"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLocale } from "@/hooks/useLocale";

function nextFrame() {
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve());
  });
}

function waitForImage(image: HTMLImageElement) {
  if (image.complete) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const done = () => {
      image.removeEventListener("load", done);
      image.removeEventListener("error", done);
      resolve();
    };
    image.addEventListener("load", done);
    image.addEventListener("error", done);
  });
}

function waitForVideo(video: HTMLVideoElement) {
  if (video.error || video.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) {
    return Promise.resolve();
  }
  return new Promise<void>((resolve) => {
    const done = () => {
      video.removeEventListener("canplaythrough", done);
      video.removeEventListener("error", done);
      resolve();
    };
    video.addEventListener("canplaythrough", done);
    video.addEventListener("error", done);
    if (video.error || video.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) {
      done();
    }
  });
}

async function waitForPageReady() {
  if (document.readyState !== "complete") {
    await new Promise<void>((resolve) => {
      window.addEventListener("load", () => resolve(), { once: true });
    });
  }
  await document.fonts.ready;
  await nextFrame();
  await nextFrame();

  const images = Array.from(document.images);
  const videos = Array.from(document.querySelectorAll("video")).filter((video) =>
    Boolean(
      video.currentSrc ||
        video.getAttribute("src") ||
        video.querySelector("source")?.getAttribute("src"),
    ),
  );
  await Promise.all([
    ...images.map(waitForImage),
    ...videos.map(waitForVideo),
  ]);
}

export function PageReadyGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t } = useLocale();
  const [readyPath, setReadyPath] = useState<string | null>(null);
  const ready = readyPath === pathname;

  useEffect(() => {
    let cancelled = false;
    const safety = window.setTimeout(() => {
      if (!cancelled) setReadyPath(pathname);
    }, 20000);

    waitForPageReady()
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setReadyPath(pathname);
      });

    return () => {
      cancelled = true;
      window.clearTimeout(safety);
    };
  }, [pathname]);

  return (
    <>
      <div aria-hidden={!ready} className={ready ? undefined : "pointer-events-none"}>
        {children}
      </div>
      {ready ? null : (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black"
          role="status"
          aria-live="polite"
        >
          <p className="font-[family-name:var(--font-display)] text-xs tracking-[0.35em] text-white/70 uppercase">
            {t.loading}
          </p>
        </div>
      )}
    </>
  );
}
