"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Download, Facebook, Image as ImageIcon, Linkedin, Share2, Twitter } from "lucide-react";
import { ResultProfile, Test } from "@/lib/types";
import { trackEvent } from "@/lib/storage";

export function SharePanel({ test, result }: { test: Test; result: ResultProfile }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState("Generate card");
  const [url, setUrl] = useState(process.env.NEXT_PUBLIC_SITE_URL ?? "");
  const text = `I got ${result.title} on PersonalityVerse.`;

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  function drawCard() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = 1200;
    canvas.height = 630;
    ctx.fillStyle = "#111827";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#12b3a8";
    ctx.fillRect(0, 0, 1200, 84);
    ctx.fillStyle = "#f4b740";
    ctx.beginPath();
    ctx.arc(990, 190, 140, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ff6b5f";
    ctx.beginPath();
    ctx.arc(150, 510, 120, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f7f5ef";
    ctx.font = "800 44px Arial";
    ctx.fillText("PersonalityVerse", 64, 56);
    ctx.font = "900 82px Arial";
    ctx.fillText(result.title, 80, 250);
    ctx.font = "500 32px Arial";
    wrapText(ctx, result.description, 82, 320, 760, 44);
    ctx.font = "700 28px Arial";
    ctx.fillText(test.title, 82, 560);
    setStatus("Card ready");
    trackEvent({ type: "result_shared", testId: test.id, resultType: result.personalityType });
  }

  function downloadCard() {
    drawCard();
    const link = document.createElement("a");
    link.download = `${result.personalityType.toLowerCase()}-personalityverse.png`;
    link.href = canvasRef.current?.toDataURL("image/png") ?? "";
    link.click();
  }

  async function copyLink() {
    await navigator.clipboard.writeText(url);
    setStatus("Link copied");
  }

  const shareLinks = [
    { label: "Twitter", icon: Twitter, href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}` },
    { label: "Facebook", icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { label: "LinkedIn", icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` }
  ];

  return (
    <div className="rounded-lg border border-ink/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={drawCard} className="inline-flex items-center gap-2 rounded-md bg-teal px-3 py-2 text-sm font-bold text-white">
          <ImageIcon size={16} /> {status}
        </button>
        <button onClick={downloadCard} className="inline-flex items-center gap-2 rounded-md bg-ink px-3 py-2 text-sm font-bold text-mist dark:bg-mist dark:text-ink">
          <Download size={16} /> Download
        </button>
        <button onClick={copyLink} className="inline-flex items-center gap-2 rounded-md border border-ink/10 px-3 py-2 text-sm font-bold dark:border-white/10">
          <Copy size={16} /> Copy link
        </button>
        {shareLinks.map(({ label, icon: Icon, href }) => (
          <a key={label} aria-label={label} title={label} href={href} target="_blank" className="grid h-10 w-10 place-items-center rounded-md border border-ink/10 dark:border-white/10">
            <Icon size={17} />
          </a>
        ))}
        <button
          onClick={() => navigator.share?.({ title: text, url })}
          className="grid h-10 w-10 place-items-center rounded-md border border-ink/10 dark:border-white/10"
          aria-label="Native share"
          title="Native share"
        >
          <Share2 size={17} />
        </button>
      </div>
      <canvas ref={canvasRef} className="mt-4 hidden w-full rounded-lg border border-ink/10 dark:border-white/10" />
    </div>
  );
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(" ");
  let line = "";
  for (const word of words) {
    const next = `${line}${word} `;
    if (ctx.measureText(next).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = `${word} `;
      y += lineHeight;
    } else {
      line = next;
    }
  }
  ctx.fillText(line, x, y);
}
