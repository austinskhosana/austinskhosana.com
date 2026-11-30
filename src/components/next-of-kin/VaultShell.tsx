"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BanknotesIcon,
  BellIcon,
  ClipboardDocumentCheckIcon,
  ClockIcon,
  Cog6ToothIcon,
  ChevronUpDownIcon,
  DocumentTextIcon,
  HomeIcon,
  SparklesIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";
import { Avatar } from "@/components/quartz/ui/avatar";
import { Button } from "@/components/quartz/ui/button";
import { Input } from "@/components/quartz/ui/input";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/quartz/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/quartz/ui/dropdown-menu";
import { Toaster } from "@/components/quartz/ui/toast";
import { cn } from "@/lib/quartz/utils";
import { useVault } from "@/components/next-of-kin/VaultState";

const navigation = [
  { href: "/overview", label: "Overview", icon: HomeIcon },
  { href: "/assets", label: "Assets", icon: BanknotesIcon },
  { href: "/documents", label: "Documents", icon: DocumentTextIcon },
  { href: "/trusted-people", label: "Trusted people", icon: UserGroupIcon },
  { href: "/learn", label: "Learn with AI", icon: SparklesIcon },
  { href: "/tasks", label: "Tasks", icon: ClipboardDocumentCheckIcon },
  { href: "/activity", label: "Activity", icon: ClockIcon },
  { href: "/settings", label: "Settings", icon: Cog6ToothIcon },
];

const mobileNavigation = navigation.filter((item) =>
  ["/overview", "/assets", "/learn", "/tasks"].includes(item.href),
);

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/overview" && pathname.startsWith(`${href}/`));
}

function VaultNavLink({
  href,
  label,
  icon: NavigationIcon,
  pathname,
  onNavigate,
  showIcon = false,
}: {
  href: string;
  label: string;
  icon: typeof HomeIcon;
  pathname: string;
  onNavigate?: () => void;
  showIcon?: boolean;
}) {
  const active = isActive(pathname, href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={cn(
        "flex min-h-(--control) items-center gap-3 rounded-soft px-3 type-label text-text-2",
        "hover:bg-hover hover:text-text-1",
        active && "bg-selected text-text-1",
      )}
    >
      {showIcon ? <NavigationIcon aria-hidden="true" className="size-4 shrink-0" /> : null}
      {label}
    </Link>
  );
}

function pageName(pathname: string) {
  if (pathname.startsWith("/assets/new")) return "Add asset";
  if (pathname.split("/").filter(Boolean).length > 1 && pathname.startsWith("/assets/")) {
    return "Asset details";
  }
  return navigation.find((item) => isActive(pathname, item.href))?.label ?? "Vault";
}

export function VaultShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const current = pageName(pathname);
  return (
    <div className="grid min-h-dvh bg-page text-text-1 md:grid-cols-[var(--sidebar)_1fr]">
      <aside className="sticky top-0 hidden h-dvh border-e border-hair bg-page p-4 md:flex md:flex-col">
        <Link href="/overview" className="flex min-h-(--control-lg) items-center rounded-soft px-2 py-2">
          <Image
            src="/images/next-of-kin-logo.png"
            alt="Next of Kin"
            width={1020}
            height={368}
            className="h-auto w-32"
          />
        </Link>
        <nav aria-label="Vault navigation" className="mt-6 flex flex-1 flex-col gap-1">
          {navigation.map((item) => (
            <VaultNavLink key={item.href} {...item} pathname={pathname} showIcon />
          ))}
        </nav>
        <div className="py-6">
          <div className="flex min-h-(--row-lg) flex-col">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full flex-1"
                    aria-label="Open account menu for Naledi Mokoena"
                  />
                }
              >
                <span className="-ms-2 -me-2 flex flex-1 items-center gap-2">
                  <Avatar name="Naledi Mokoena" decorative />
                  <span className="min-w-0 flex-1 text-start">
                    <span className="block truncate type-label">Naledi Mokoena</span>
                    <span className="block truncate type-body-sm text-text-2">Owner</span>
                  </span>
                  <ChevronUpDownIcon aria-hidden="true" className="size-4 text-text-2" />
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start">
                <DropdownMenuLinkItem href="/settings">Open settings</DropdownMenuLinkItem>
                <DropdownMenuLinkItem href="/trusted-people">Manage trusted people</DropdownMenuLinkItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.replace("/")}>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </aside>

      <div className="min-w-0 pb-20 md:pb-0">
        <header className="sticky top-0 z-10 flex h-(--topbar) items-center gap-3 border-b border-hair bg-page px-(--gutter-sm) sm:px-(--gutter)">
          <Link href="/overview" className="md:hidden" aria-label="Next of Kin overview">
            <Image
              src="/images/next-of-kin-logo.png"
              alt=""
              width={1020}
              height={368}
              className="h-auto w-20"
            />
          </Link>
          <div className="min-w-0 flex-1 max-w-(--search-max)">
            <Input
              mode="search"
              value={searchQuery}
              onValueChange={setSearchQuery}
              placeholder="Search your vault"
              aria-label="Search your vault"
            />
          </div>
          <div className="ms-auto flex shrink-0 items-center gap-2">
            <Button variant="secondary" size="icon-sm" aria-label="View notifications">
              <BellIcon aria-hidden="true" className="size-4" />
            </Button>
            <Button nativeButton={false} variant="secondary" size="icon-sm" aria-label="Open settings" render={<Link href="/settings" />}>
              <Cog6ToothIcon aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </header>
        {children}
      </div>

      <nav
        aria-label="Mobile vault navigation"
        className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t border-hair bg-page p-2 pb-[max(var(--space-2),env(safe-area-inset-bottom))] md:hidden"
      >
        {mobileNavigation.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-(--control-lg) items-center justify-center rounded-soft px-1 type-label-sm text-text-2",
                active && "bg-selected text-text-1",
              )}
            >
              {item.label.replace(" with AI", "")}
            </Link>
          );
        })}
        <Button variant="ghost" size="sm" onClick={() => setMenuOpen(true)}>
          More
        </Button>
      </nav>

      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent size="sm">
          <DialogHeader><DialogTitle>All vault pages</DialogTitle></DialogHeader>
          <DialogBody>
            <nav aria-label="All vault pages" className="flex flex-col gap-1">
              {navigation.map((item) => (
                <VaultNavLink
                  key={item.href}
                  {...item}
                  pathname={pathname}
                  onNavigate={() => setMenuOpen(false)}
                />
              ))}
            </nav>
          </DialogBody>
        </DialogContent>
      </Dialog>
      <Toaster />
    </div>
  );
}

export function VaultPage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-(--container) flex-col gap-6 px-(--gutter-sm) py-6 sm:px-(--gutter)",
        className,
      )}
    >
      {children}
    </div>
  );
}
