"use client";

import type { CSSProperties, MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wordmark } from "./Wordmark";
import { ThemeToggle } from "@/components/theme";

type NavItemId = "home" | "projects" | "experience" | "resume" | "contact";

interface NavDockItem {
  id: NavItemId;
  href: string;
  label: string;
  pale: string;
  tone: string;
}

const NAV_ITEMS: readonly NavDockItem[] = [
  {
    id: "home",
    href: "/",
    label: "Home",
    pale: "var(--tag-bg)",
    tone: "var(--ink)",
  },
  {
    id: "projects",
    href: "/projects",
    label: "Projects",
    pale: "var(--blue-bg)",
    tone: "var(--blue-ink)",
  },
  {
    id: "experience",
    href: "/experience",
    label: "Experience",
    pale: "var(--apricot-bg)",
    tone: "var(--apricot-ink)",
  },
  {
    id: "resume",
    href: "/resume",
    label: "Résumé",
    pale: "var(--lav-bg)",
    tone: "var(--lav-ink)",
  },
  {
    id: "contact",
    href: "/contact",
    label: "Contact",
    pale: "var(--mint-bg)",
    tone: "var(--mint-ink)",
  },
];

function isRouteActive(pathname: string, item: NavDockItem): boolean {
  if (item.href === "/") {
    return pathname === "/";
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function DockArtIcon({
  id,
  className = "shell-nav-art",
}: {
  id: NavItemId;
  className?: string;
}) {
  switch (id) {
    case "home":
      return (
        <svg
          aria-hidden="true"
          className={className}
          viewBox="0 0 36 36"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path
            d="M6 15 18 5l12 10v13.8q0 2-2 2H8q-2 0-2-2Z"
            fill="#fefefe"
            stroke="#9a9da3"
            strokeWidth="1.25"
          />
          <path
            d="M24 11V6h3v8"
            fill="#7d8490"
            stroke="#555d68"
            strokeWidth="1.3"
          />
          <path
            d="m3.5 17 13-11q1.5-1.25 3 0l13 11"
            stroke="#343b45"
            strokeWidth="4.5"
          />
          <path
            d="m3.5 16 13-11q1.5-1.25 3 0l13 11"
            stroke="#636e7d"
            strokeWidth="3.2"
          />
          <path
            d="M14 30.5V23a4 4 0 1 1 8 0v7.5Z"
            fill="#727f91"
            stroke="#475262"
          />
          <circle cx="20" cy="25.7" r=".77" fill="white" />
        </svg>
      );
    case "projects":
      return (
        <svg
          aria-hidden="true"
          className={className}
          viewBox="0 0 36 36"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path
            d="M3.3 27V9.1c0-2.5 1.2-3.5 3.4-3.5H14l3.4 3.5H29q3 0 3 3V27Z"
            fill="#4986e9"
            stroke="#376eca"
            strokeWidth="1.4"
          />
          <path
            d="m6.8 12.5 21-3.1 1.4 13-21.1 2.3Z"
            fill="#e8f0ff"
            stroke="#b2cdf8"
            strokeWidth="1.2"
          />
          <path
            d="m6.2 11 22.7 1-1 11-22.4-1Z"
            fill="white"
            stroke="#c3d9f5"
            strokeWidth="1.2"
          />
          <path
            d="M2.8 15.8C2.6 14.7 3.2 14 4.5 14h27.4c1.2 0 1.7.8 1.5 2l-1.6 11.4c-.1 1.6-1.2 2.6-2.9 2.6H7.1q-2.7 0-2.9-2.4Z"
            fill="#83b8ff"
            stroke="#457ed5"
            strokeWidth="1.35"
          />
          <path d="M4.5 15.5h27" stroke="#c5e2ff" strokeWidth="1.2" />
        </svg>
      );
    case "experience":
      return (
        <svg
          aria-hidden="true"
          className={className}
          viewBox="0 0 36 36"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path
            d="M12 11V7c0-1.2.9-2 2.2-2h7.6c1.4 0 2.2.9 2.2 2v4"
            stroke="#784f37"
            strokeWidth="2.8"
          />
          <rect
            x="3.6"
            y="10"
            width="28.8"
            height="20.4"
            rx="3.4"
            fill="#bc7850"
            stroke="#855132"
            strokeWidth="1.4"
          />
          <path
            d="M3.1 13q0-3.6 3.4-3.6h23q3.4 0 3.4 3.6v5q-12 5.9-29.8 0Z"
            fill="#e5a676"
            stroke="#935934"
            strokeWidth="1.4"
          />
          <path d="M6 11h24" stroke="#ffdcac" strokeWidth="1.2" />
          <rect
            x="15.4"
            y="18.1"
            width="5.2"
            height="5.5"
            rx="1.3"
            fill="#ffe1ab"
            stroke="#71482b"
            strokeWidth="1.2"
          />
        </svg>
      );
    case "resume":
      return (
        <svg
          aria-hidden="true"
          className={className}
          viewBox="0 0 36 36"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <g transform="rotate(9 18 18)">
            <rect
              x="9"
              y="4"
              width="21"
              height="28"
              rx="3"
              fill="#b9a0ef"
              stroke="#8263be"
              strokeWidth="1.2"
            />
          </g>
          <path
            d="M8 3.3h13l7 7V29q0 2.8-2.9 2.8H8Q5.4 31.8 5.4 29V6Q5.4 3.3 8 3.3Z"
            fill="var(--lav-bg)"
            stroke="#8867bc"
            strokeWidth="1.4"
          />
          <path
            d="M21 3.4v5.1q0 2.1 2.2 2.1h4.7Z"
            fill="#d2bcf7"
            stroke="#8867bc"
            strokeWidth="1.25"
          />
          <path d="M10 10h5" stroke="#7650b4" strokeWidth="2.5" />
          <path
            d="M10 16h13m-13 4h13m-13 4h8"
            stroke="#ac8ee1"
            strokeWidth="1.7"
          />
        </svg>
      );
    case "contact":
      return (
        <svg
          aria-hidden="true"
          className={className}
          viewBox="0 0 36 36"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <rect
            x="3"
            y="7.1"
            width="30"
            height="22.3"
            rx="3.9"
            fill="#a2dece"
            stroke="#348975"
            strokeWidth="1.4"
          />
          <path
            d="m4.6 27 10.2-9.7m6.5.1 10 9.6"
            stroke="#57a994"
            strokeWidth="1.3"
          />
          <path
            d="M3.6 10.5q.7-3.4 3.5-3.4H29q2.8 0 3.6 3.4L20.5 20a4 4 0 0 1-5 0Z"
            fill="#d7f7ed"
            stroke="#348975"
            strokeWidth="1.4"
          />
          <path d="M7.8 8.6h20.5" stroke="var(--surface)" strokeWidth="1.2" />
        </svg>
      );
  }
}

const NAVBAR_CSS = `
.shell-nav-links {
  display: none;
  flex-direction: column;
  width: 100%;
  padding: 6px;
  gap: 2px;
  align-items: stretch;
  border-radius: 15px;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: 0 2px 5px #00000005, 0 4px 14px -9px #00000033;
}
.shell-nav-links[data-open="true"] {
  display: flex;
}
.shell-nav-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  gap: 4px;
  border-radius: 9px;
  min-height: 43px;
  padding: 0 10px;
  color: var(--tone);
  letter-spacing: -0.012em;
  white-space: nowrap;
  text-decoration: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 150ms ease;
}
.shell-nav-item[aria-current="page"] {
  background: var(--pale);
}
.shell-nav-art {
  width: 23px;
  height: 23px;
  flex: none;
  transform-origin: 50% 75%;
  transition: transform 180ms cubic-bezier(0.23, 1, 0.32, 1);
}
.shell-nav-label {
  display: grid;
  grid-template-columns: 1fr;
  opacity: 1;
  transition:
    grid-template-columns 180ms cubic-bezier(0.23, 1, 0.32, 1),
    opacity 140ms ease;
}
.shell-nav-label-inner {
  overflow: hidden;
  min-width: 0;
  letter-spacing: -0.012em;
  font-size: 14.5px;
  font-weight: 590;
}
.shell-nav-label-inner::before {
  content: "";
  display: inline-block;
  width: 8px;
}
.shell-nav-label-inner::after {
  content: "";
  display: inline-block;
  width: 4px;
}
.shell-nav-launch {
  background: var(--surface);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 10px;
  border-radius: 11px;
  min-height: 40px;
  font-size: 14px;
  font-weight: 590;
  color: var(--ink);
  border: 1px solid var(--line);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.shell-nav-launch-art {
  width: 21px;
  height: 21px;
  flex: none;
}
.shell-nav-lines {
  width: 16px;
  height: 17px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 1.85;
  flex: none;
}
.shell-nav-lines path {
  transform-origin: center;
  transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1);
}
.shell-nav-launch[aria-expanded="true"] .shell-nav-lines path:first-child {
  transform: translateY(4px) rotate(45deg);
  transform-origin: 12px 8px;
}
.shell-nav-launch[aria-expanded="true"] .shell-nav-lines path + path {
  transform: translateY(-4px) rotate(-45deg);
  transform-origin: 12px 16px;
}

@media (max-width: 639.98px) {
  .shell-nav-item[aria-current="page"]::after {
    content: "";
    display: block;
    margin-left: auto;
    margin-right: 6px;
    width: 6px;
    height: 11px;
    transform: translateY(-1px) rotate(45deg);
    border: solid currentColor;
    border-width: 0 1.6px 1.6px 0;
  }
}

@media (min-width: 640px) {
  .shell-nav-launch {
    display: none;
  }
  .shell-nav-links {
    display: flex;
    flex-direction: row;
    width: auto;
    align-items: center;
    padding: 5px;
    gap: 3px;
    border-radius: 18px;
  }
  .shell-nav-item {
    width: auto;
    justify-content: center;
    gap: 0;
    border-radius: 12px;
    min-height: 44px;
    padding: 0 10px;
  }
  .shell-nav-art {
    width: 26px;
    height: 26px;
  }
  .shell-nav-label {
    grid-template-columns: 0fr;
    opacity: 0;
  }
  .shell-nav-item[aria-current="page"] .shell-nav-label {
    grid-template-columns: 1fr;
    opacity: 1;
  }
  .shell-nav-item:not([aria-current="page"])::after {
    content: attr(aria-label);
    background: var(--ink);
    color: var(--surface);
    font: 520 12px/1.35 var(--font-hanken), system-ui, sans-serif;
    border-radius: 7px;
    position: absolute;
    top: calc(100% + 10px);
    left: 50%;
    transform: translate(-50%, -3px);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    padding: 5px 9px;
    z-index: 30;
    transition:
      opacity 140ms ease,
      transform 140ms cubic-bezier(0.23, 1, 0.32, 1);
  }
  .shell-nav-item:not([aria-current="page"]):focus-visible::after {
    opacity: 1;
    visibility: visible;
    transform: translate(-50%, 0);
  }
}

@media (hover: hover) and (pointer: fine) {
  .shell-nav-item:hover {
    background: var(--pale);
  }
}

@media (min-width: 640px) and (hover: hover) and (pointer: fine) {
  .shell-nav-item:hover .shell-nav-art {
    transform: translateY(-2px) rotate(-6deg);
  }
  .shell-nav-item:not([aria-current="page"]):hover::after {
    opacity: 1;
    visibility: visible;
    transform: translate(-50%, 0);
    transition-delay: 125ms;
  }
}

@media (prefers-reduced-motion: reduce) {
  .shell-nav-item:hover .shell-nav-art {
    transform: none !important;
  }
}
`;

export function Navbar() {
  const pathname = usePathname() ?? "/";
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const launchRef = useRef<HTMLButtonElement | null>(null);

  const menuOpen = openForPath === pathname;

  const activeItem =
    NAV_ITEMS.find((item) => isRouteActive(pathname, item)) ?? NAV_ITEMS[0];

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const onMqChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setOpenForPath(null);
      }
    };
    mq.addEventListener("change", onMqChange);
    return () => {
      mq.removeEventListener("change", onMqChange);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
        launchRef.current?.focus({ preventScroll: true });
      }
    };

    const onOutside = (event: Event) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        drawerRef.current?.contains(target) ||
        launchRef.current?.contains(target)
      ) {
        return;
      }
      setOpenForPath(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [menuOpen]);

  const handleToggleMenu = (event: MouseEvent<HTMLButtonElement>) => {
    const willOpen = !menuOpen;
    const isKeyboard = event.detail === 0;
    setOpenForPath(willOpen ? pathname : null);
    if (willOpen && isKeyboard) {
      requestAnimationFrame(() => {
        const target =
          drawerRef.current?.querySelector<HTMLElement>(
            '[aria-current="page"]',
          ) ?? drawerRef.current?.querySelector<HTMLElement>("a");
        target?.focus({ preventScroll: true });
      });
    }
  };

  return (
    <header className="site-wrap relative mb-7 flex min-h-[44px] flex-wrap items-center justify-between gap-[10px] sm:mb-10 sm:min-h-[56px] sm:flex-nowrap sm:gap-[20px]">
      <style>{NAVBAR_CSS}</style>

      <Wordmark />

      <div className="flex items-center gap-[10px] sm:gap-3">
      <button
        ref={launchRef}
        type="button"
        className="shell-nav-launch"
        aria-expanded={menuOpen}
        aria-controls="site-nav-drawer"
        aria-label={`Menu, current section ${activeItem.label}`}
        onClick={handleToggleMenu}
      >
        <DockArtIcon id={activeItem.id} className="shell-nav-launch-art" />
        <span>Menu</span>
        <svg
          className="shell-nav-lines"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M4 8h16" />
          <path d="M4 16h16" />
        </svg>
      </button>

      <nav
        ref={drawerRef}
        id="site-nav-drawer"
        aria-label="Primary navigation"
        data-open={menuOpen ? "true" : "false"}
        className="shell-nav-links"
      >
        {NAV_ITEMS.map((item) => {
          const active = isRouteActive(pathname, item);
          const itemStyle = {
            "--pale": item.pale,
            "--tone": item.tone,
          } as CSSProperties;

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              style={itemStyle}
              className="shell-nav-item"
              onClick={() => setOpenForPath(null)}
            >
              <DockArtIcon id={item.id} className="shell-nav-art" />
              <span className="shell-nav-label">
                <span className="shell-nav-label-inner">{item.label}</span>
              </span>
            </Link>
          );
        })}
      </nav>

      <ThemeToggle
        className="pressable inline-flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)] [&_svg]:h-[18px] [&_svg]:w-[18px] sm:h-[46px] sm:w-[46px]"
      />
      </div>
    </header>
  );
}
