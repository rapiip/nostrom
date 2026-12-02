import { clsx } from "clsx";
import { Suspense } from "react";
import { NavLink, Outlet, Link, useLocation } from "react-router-dom";
import { Crosshair, Plus, Pulse, Vault } from "@phosphor-icons/react";
import { useWallet } from "@/hooks/useWallet";
import { Logo } from "@/components/landing/Logo";
import { ConnectButton } from "@/components/web3/ConnectButton";
import { BuiltOnBotChain } from "@/components/web3/BuiltOnBotChain";
import { GetBotLink, LowBalanceNotice } from "@/components/web3/FundWallet";
import { WalletEventToasts } from "@/components/web3/WalletEventToasts";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { Notice, Skeleton } from "@/components/ui/Panel";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV = [
  { to: "/app", label: "Vaults", icon: Vault, end: true },
  { to: "/app/new", label: "Create", icon: Plus, end: false },
  { to: "/app/lookup", label: "Look up", icon: Pulse, end: false },
  { to: "/app/keeper", label: "Keeper", icon: Crosshair, end: false },
] as const;

export function AppShell() {
  const wallet = useWallet();
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-dvh flex-col bg-ink-950 lg:flex-row">
      <WalletEventToasts />
      <a
        href="#app-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:border focus:border-signal focus:bg-ink-900 focus:px-3 focus:py-2 focus:text-[13px] focus:text-text"
      >
        Skip to content
      </a>

      <aside className="workspace-nav">
        <Link to="/" className="flex min-h-11 items-center gap-2.5 text-text" aria-label="Nostrom overview">
          <Logo className="h-5 w-auto" />
          <span className="font-display text-2xl font-semibold tracking-tight">Nostrom</span>
        </Link>
        <div className="workspace-wallet flex items-center gap-1">
          <ThemeToggle />
          <ConnectButton size="sm" />
        </div>
        <nav aria-label="Console" className="workspace-links">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => clsx("workspace-link", isActive && "active")}>
              <Icon size={18} aria-hidden />
              {label}
            </NavLink>
          ))}
        </nav>
        <Link to="/reference" className="mt-auto hidden border-t border-line pt-5 text-sm text-text-dim lg:block">Protocol reference ↗</Link>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="hidden h-[76px] items-center justify-between gap-4 border-b border-line px-8 lg:flex">
          <p className="label">Vault console <span className="mx-2" aria-hidden>/</span>
            <span className="text-text">{NAV.find((item) => pathname === item.to)?.label ?? "Vault detail"}</span>
          </p>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <ConnectButton size="sm" />
          </div>
        </header>

      {/* Global banners. Testnet is stated plainly so nobody mistakes a test
          vault for a real one, and a missing factory is a configuration fact
          rather than a page-level error. */}
      {wallet.status === "connected" && (
        <div className="mx-auto w-full max-w-[1240px] px-5 pt-5 sm:px-8">
          <div className="flex flex-col gap-3">
            {wallet.chainId === 968 && (
              <Notice tone="info">
                You are on <span className="text-text">BOT Chain Testnet</span>. Test BOT has no
                value, so nothing here is at risk. Need gas?{" "}
                <GetBotLink chainId={wallet.chainId} compact /> tops you up for free.
              </Notice>
            )}
            <LowBalanceNotice />
            {wallet.isFactoryMissing && (
              <Notice tone="warn" title="No factory configured for this network">
                Vault discovery and creation are unavailable here. You can still monitor a vault,
                send heartbeats and fire the switch by address: use{" "}
                <Link to="/app/lookup" className="text-signal underline decoration-signal/30 underline-offset-2 hover:decoration-signal">
                  Look up
                </Link>
                .
              </Notice>
            )}
          </div>
        </div>
      )}

      <main id="app-main" tabIndex={-1} className="mx-auto w-full max-w-[1240px] flex-1 px-5 py-8 sm:px-8 sm:py-10">
        {/* Route-level containment. Keyed by path so navigating away from a
            broken screen clears the error, and the shell (nav, wallet) stays
            usable either way. The inner Suspense keeps the header in place while
            a lazy route downloads, instead of blanking the whole page. */}
        <ErrorBoundary key={pathname} scope="route">
          <Suspense fallback={<RouteSkeleton />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-5 py-6 sm:px-8">
          <p className="text-[12px] text-text-faint">
            Nostrom · Fail-safe vaults for autonomous agent treasuries.
          </p>
          <div className="flex items-center gap-4">
            <BuiltOnBotChain />
            <Link
              to="/reference"
              className="inline-flex min-h-[36px] cursor-pointer items-center text-[12px] text-text-dim no-underline transition-colors duration-150 hover:text-text"
            >
              Reference
            </Link>
            <Link
              to="/"
              className="inline-flex min-h-[36px] cursor-pointer items-center text-[12px] text-text-dim no-underline transition-colors duration-150 hover:text-text"
            >
              Overview
            </Link>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}


/** Placeholder shaped like a console page header plus a panel. */
function RouteSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      <span className="sr-only">Loading…</span>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-3.5 w-80 max-w-full" />
      </div>
      <Skeleton className="h-48 w-full" />
    </div>
  );
}
