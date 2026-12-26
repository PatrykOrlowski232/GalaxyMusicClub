"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import jsQR from "jsqr";
import { destinationFromPosterScan } from "@/lib/poster-scan";
import { useLocale } from "@/hooks/useLocale";

type CampusId = "wsb" | "asp";

export function CampusPosterScanner({ campus }: { campus: CampusId }) {
  const { t } = useLocale();
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastUnknown = useRef<string | null>(null);
  const copy = t.campus;

  useEffect(() => {
    if (!active) return;
    let stream: MediaStream | null = null;
    let frame = 0;
    let stopped = false;

    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
        const video = videoRef.current;
        if (!video || stopped) return;
        video.srcObject = stream;
        await video.play();
        scan();
      } catch {
        setError(copy.cameraError);
        setActive(false);
      }
    }

    function scan() {
      if (stopped) return;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (video && canvas && video.readyState >= 2) {
        const width = video.videoWidth;
        const height = video.videoHeight;
        if (width && height) {
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(video, 0, 0, width, height);
            const image = ctx.getImageData(0, 0, width, height);
            const result = jsQR(image.data, width, height);
            if (result?.data) {
              const destination = destinationFromPosterScan(result.data);
              if (destination) {
                stopped = true;
                try {
                  localStorage.setItem("galaxy-campus", campus);
                } catch {
                  // ignore
                }
                router.push(destination);
                return;
              }
              if (lastUnknown.current !== result.data) {
                lastUnknown.current = result.data;
                setError(copy.unknownCode);
              }
            }
          }
        }
      }
      frame = requestAnimationFrame(scan);
    }

    void start();
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [active, campus, copy.cameraError, copy.unknownCode, router]);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-4 py-16">
      <p className="text-center text-xs tracking-[0.3em] text-galaxy-pink uppercase">
        {campus.toUpperCase()}
      </p>
      <h1 className="mt-4 text-center font-[family-name:var(--font-display)] text-3xl tracking-wide">
        {copy.title}
      </h1>
      <p className="mt-4 text-center text-sm text-galaxy-muted">{copy.body}</p>

      <div className="mt-8 overflow-hidden border border-white/10 bg-black">
        <video
          ref={videoRef}
          className={`aspect-[3/4] w-full object-cover ${active ? "block" : "hidden"}`}
          playsInline
          muted
        />
        {!active ? (
          <div className="flex aspect-[3/4] items-center justify-center px-6 text-center text-sm text-galaxy-muted">
            {copy.ready}
          </div>
        ) : null}
      </div>
      <canvas ref={canvasRef} className="hidden" />

      {error ? <p className="mt-4 text-center text-sm text-galaxy-pink">{error}</p> : null}

      <button
        type="button"
        onClick={() => {
          setError(null);
          setActive(true);
        }}
        className="galaxy-glow mt-6 bg-white px-5 py-3 text-sm font-semibold tracking-wider text-black transition hover:bg-galaxy-pink"
      >
        {active ? copy.scanning : copy.scan}
      </button>
    </div>
  );
}
