import { useEffect, useState } from "react";
import { Route, Switch, Link, useLocation, useRoute } from "wouter";
import { Menu, Sun, Moon, Monitor, Settings2, BookOpen, BookMarked, Library, Sigma } from "lucide-react";
import { ConstantsDialog } from "../components/ConstantsDialog";
import { ChangelogDialog } from "../components/ChangelogDialog";
import { chapters } from "../../content/site";
import { useBook, type ThemeSetting } from "./store";
import { useApplyTheme } from "./theme";
import { HomePage, ChapterPage, GlossaryPage, BibliographyPage, NotFound } from "./pages";
import { version } from "../../package.json";

const DRAWER_ID = "nav-drawer";

function ThemeSwitch() {
  const theme = useBook((s) => s.theme);
  const setTheme = useBook((s) => s.setTheme);
  const order: ThemeSetting[] = ["system", "light", "dark"];
  const Icon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;
  const next = order[(order.indexOf(theme) + 1) % order.length]!;
  return (
    <button className="btn btn-ghost btn-sm btn-square" onClick={() => setTheme(next)} title={`Theme: ${theme} (click for ${next})`} aria-label={`Theme: ${theme}`}>
      <Icon size={18} />
    </button>
  );
}

function SettingsMenu() {
  const autoFill = useBook((s) => s.autoFill);
  const setAutoFill = useBook((s) => s.setAutoFill);
  const resetAll = useBook((s) => s.resetAll);
  return (
    <div className="dropdown dropdown-end">
      <button tabIndex={0} className="btn btn-ghost btn-sm btn-square" aria-label="Settings">
        <Settings2 size={18} />
      </button>
      <div tabIndex={0} className="dropdown-content card card-sm bg-base-100 border border-base-300 shadow-lg w-72 z-30 font-ui">
        <div className="card-body gap-3">
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" className="toggle toggle-primary toggle-sm mt-0.5" checked={autoFill} onChange={(e) => setAutoFill(e.target.checked)} />
            <span>
              <span className="font-semibold block text-sm">Fill in derivations</span>
              <span className="text-xs opacity-75">Show every derivation step completed. Turn off to work through them yourself.</span>
            </span>
          </label>
          <button
            className="btn btn-sm btn-outline btn-error"
            onClick={() => {
              if (confirm("Clear all your answers in every chapter?")) resetAll();
            }}
          >
            Reset all progress
          </button>
        </div>
      </div>
    </div>
  );
}

function closeDrawer() {
  const el = document.getElementById(DRAWER_ID) as HTMLInputElement | null;
  if (el) el.checked = false;
}

function Sidebar({ toc, onConstants }: { toc: TocItem[]; onConstants: () => void }) {
  const [, params] = useRoute("/chapter/:slug");
  const current = params?.slug;
  return (
    <nav className="sidebar font-ui" aria-label="Contents">
      <Link href="/" className="sidebar-brand" onClick={closeDrawer}>
        <span className="sidebar-logo" aria-hidden>φ</span>
        <span>
          <span className="block font-semibold leading-tight">Quantum Field Theory</span>
          <span className="block text-xs opacity-70">an interactive primer</span>
        </span>
      </Link>
      {[...new Set(chapters.map((c) => c.part))].map((part) => (
      <ul key={part} className="menu menu-sm w-full p-0">
        <li className="menu-title sidebar-part">Part {part}</li>
        {chapters.filter((c) => c.part === part).map((c) => (
          <li key={c.slug}>
            <Link href={`/chapter/${c.slug}`} className={current === c.slug ? "menu-active" : ""} onClick={closeDrawer}>
              <span className="chapter-num-sm">{c.number}</span>
              {c.short}
            </Link>
            {current === c.slug && toc.length > 0 && (
              <ul>
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} onClick={closeDrawer} className="text-xs">
                      {t.text}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      ))}
      <ul className="menu menu-sm w-full p-0 mt-4 border-t border-base-300 pt-3">
        <li>
          <Link href="/" onClick={closeDrawer}>
            <BookOpen size={15} /> Course outline
          </Link>
        </li>
        <li>
          <Link href="/glossary" onClick={closeDrawer}>
            <BookMarked size={15} /> Glossary
          </Link>
        </li>
        <li>
          <button onClick={() => (closeDrawer(), onConstants())}>
            <Sigma size={15} /> Constants
          </button>
        </li>
        <li>
          <Link href="/bibliography" onClick={closeDrawer}>
            <Library size={15} /> Bibliography
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export interface TocItem {
  id: string;
  text: string;
}

/** Scroll to the #hash after navigation (content renders after the route change). */
function useScrollToHash() {
  const [location] = useLocation();
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    requestAnimationFrame(() => {
      if (hash) document.getElementById(hash)?.scrollIntoView();
      else window.scrollTo(0, 0);
    });
  }, [location]);
}

export function App() {
  useApplyTheme();
  useScrollToHash();
  const [toc, setToc] = useState<TocItem[]>([]);
  const [constantsOpen, setConstantsOpen] = useState(false);
  const [changelogOpen, setChangelogOpen] = useState(false);

  return (
    <div className={`drawer lg:drawer-open`}>
      <input id={DRAWER_ID} type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col min-h-screen">
        <header className="topbar">
          <label htmlFor={DRAWER_ID} className="btn btn-ghost btn-sm btn-square lg:hidden" aria-label="Open contents">
            <Menu size={18} />
          </label>
          <Link href="/" className="font-ui font-semibold lg:hidden truncate">
            QFT primer
          </Link>
          <button
            className="badge badge-ghost badge-sm font-mono shrink-0 cursor-pointer hover:badge-primary"
            onClick={() => setChangelogOpen(true)}
            title={`Version ${version}: what's new. 0.x while the book is being written; the minor number counts finished chapters`}
            aria-label={`Version ${version}: show what's new`}
          >
            v{version}
          </button>
          <div className="flex-1" />
          <Link href="/glossary" className="btn btn-ghost btn-sm font-ui hidden sm:inline-flex">
            <BookMarked size={16} /> Glossary
          </Link>
          <button className="btn btn-ghost btn-sm font-ui" onClick={() => setConstantsOpen(true)} title="Constants and conversions">
            <Sigma size={16} /> <span className="hidden sm:inline">Constants</span>
          </button>
          <SettingsMenu />
          <ThemeSwitch />
        </header>
        <main className="flex-1">
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/chapter/:slug">{(p) => <ChapterPage slug={p.slug} onToc={setToc} />}</Route>
            <Route path="/glossary" component={GlossaryPage} />
            <Route path="/bibliography" component={BibliographyPage} />
            <Route component={NotFound} />
          </Switch>
        </main>
      </div>
      <div className="drawer-side z-40">
        <label htmlFor={DRAWER_ID} aria-label="Close contents" className="drawer-overlay" />
        <Sidebar toc={toc} onConstants={() => setConstantsOpen(true)} />
      </div>
      <ConstantsDialog open={constantsOpen} onClose={() => setConstantsOpen(false)} />
      <ChangelogDialog open={changelogOpen} onClose={() => setChangelogOpen(false)} />
    </div>
  );
}
