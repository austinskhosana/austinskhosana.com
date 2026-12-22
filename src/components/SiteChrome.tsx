"use client";

import { usePathname } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FloatingDock } from "@/components/FloatingDock";
import { LatestPostWidget } from "@/components/LatestPostWidget";
import { WindowManagerProvider } from "@/components/windows/WindowManagerContext";
import { WindowLayer } from "@/components/windows/WindowLayer";
import { CustomCursor } from "@/components/CustomCursor";
import { DockRefraction } from "@/components/DockRefraction";
import type { BlogPost } from "@/lib/data";

const vaultRoutes = [
  "/overview",
  "/assets",
  "/documents",
  "/trusted-people",
  "/learn",
  "/tasks",
  "/activity",
  "/settings",
];

export function SiteChrome({
  children,
  widgetPosts,
}: {
  children: React.ReactNode;
  widgetPosts: BlogPost[];
}) {
  const pathname = usePathname();
  const isVault = vaultRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (isVault) {
    return <main className="min-h-dvh flex-1">{children}</main>;
  }

  const isCaseStudy = pathname.startsWith("/work/");
  const hasDock =
    pathname !== "/offer" &&
    !pathname.startsWith("/pitch/") &&
    pathname !== "/prototypes/kale";
  const hasSideDock = hasDock && !isCaseStudy;

  return (
    <WindowManagerProvider>
      <CustomCursor />
      <Nav />
      {hasSideDock && <LatestPostWidget posts={widgetPosts} />}
      <main className={`flex-1 pb-8${hasSideDock ? " portfolio-content-with-dock" : ""}`}>
        {children}
      </main>
      <Footer />
      {pathname === "/" && <DockRefraction edge="left" />}
      {isCaseStudy && <DockRefraction />}
      {hasDock && <FloatingDock />}
      <WindowLayer />
    </WindowManagerProvider>
  );
}
