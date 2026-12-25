"use client";

import Image from "next/image";
import { useLocale } from "@/hooks/useLocale";

export function BarPageContent() {
  const { t } = useLocale();

  return (
    <>
      <h1 className="sr-only">{t.bar.title}</h1>
      <video
        className="block aspect-video h-auto w-full bg-black object-fill [mask-image:linear-gradient(to_bottom,black_62%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,black_62%,transparent)]"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-label={t.bar.videoLabel}
      >
        <source src="/bar-v3.mp4" type="video/mp4" />
      </video>
      <div className="relative -mt-28 sm:-mt-40">
        <Image
          src="/bar-menu-v2.jpg"
          alt={t.bar.menuAlt}
          width={768}
          height={1024}
          sizes="100vw"
          className="mt-0 block h-auto w-full [mask-image:linear-gradient(to_bottom,transparent,black_16%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_16%)]"
          priority
        />
      </div>
    </>
  );
}
