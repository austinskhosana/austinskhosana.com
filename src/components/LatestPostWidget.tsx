"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import type { BlogPost } from "@/lib/data";
import { OSLink } from "@/components/windows/OSLink";
import { useAutoplayVideo } from "@/components/useAutoplayVideo";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function PostCard({
  post,
  className,
}: {
  post: BlogPost;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useAutoplayVideo(videoRef);

  return (
    <OSLink
      href={`/blog/${post.slug}`}
      windowKey={`blog:${post.slug}`}
      className={`flex items-center gap-3.5 rounded-2xl border border-border bg-white/50 p-3.5 shadow-lg shadow-black/5 backdrop-blur-xl ${className ?? ""}`}
    >
      {post.video ? (
        <video
          ref={videoRef}
          src={post.video}
          className="h-12 w-12 shrink-0 rounded-lg object-cover"
          autoPlay
          loop
          muted
          playsInline
        />
      ) : (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-foreground text-lg leading-none text-background">
          ✽
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-mono text-xs text-muted">
          {formatDate(post.date)}
        </span>
        <span className="text-sm leading-snug font-normal text-foreground">
          {post.title}
        </span>
      </div>
    </OSLink>
  );
}

export function LatestPostWidget({ posts }: { posts: BlogPost[] }) {
  const pathname = usePathname();
  const [primary, secondary] = posts;

  if (
    pathname?.startsWith("/work/") ||
    pathname?.startsWith("/pitch/") ||
    pathname === "/offer"
  ) {
    return null;
  }

  return (
    <div className="group absolute top-6 right-6 z-30 hidden w-72 sm:block">
      <span
        className="absolute -top-[9px] -right-[9px] z-20 grid h-7 w-7 place-items-center rounded-full bg-[#f01616] text-[13px] leading-none font-[620] tabular-nums text-white transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-0.5"
        aria-label="You’ve got 2 messages"
      >
        2
      </span>
      {secondary && (
        <PostCard
          post={secondary}
          className="absolute inset-x-0 top-0 z-0 origin-top translate-y-5 scale-[0.9] opacity-90 shadow-xl shadow-black/10 transition-all duration-300 ease-out group-hover:translate-y-[calc(100%+10px)] group-hover:scale-100 group-hover:opacity-100"
        />
      )}
      <PostCard
        post={primary}
        className="relative z-10 transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
      />
    </div>
  );
}
