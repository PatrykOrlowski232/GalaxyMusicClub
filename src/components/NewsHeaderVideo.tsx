"use client";

import { useLocale } from "@/hooks/useLocale";

export function NewsHeaderVideo() {
  const { t } = useLocale();

  return (
    <>
      <h1 className="sr-only">{t.news.title}</h1>
      <video
        className="block aspect-video h-auto w-full bg-black object-fill [mask-image:linear-gradient(to_bottom,black_82%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-label={t.news.videoLabel}
      >
        <source src="/news-v2.mp4" type="video/mp4" />
      </video>
    </>
  );
}
