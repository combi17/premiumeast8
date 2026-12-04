"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowUpRight, BarChart3, Building2, Eye, EyeOff, FileText,
  LockKeyhole, LogOut, Pencil, Plus, RotateCcw, Search, Trash2, X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useDemoContent } from "@/components/DemoContentProvider";
import { useSlidingIndicator } from "@/components/useSlidingIndicator";
import {
  COUNTRIES, STATUS_LABELS, formatDate, formatPriceEur,
  type BlogPost, type Property,
} from "@/data/mock-data";
import { getArticleHref, getPropertyHref } from "@/lib/content-links";
import { ArticleForm, PropertyForm } from "./AdminForms";

const SESSION_KEY = "premium-east8-admin-demo";
const tabs = [
  { id: "properties", label: "Properties", icon: Building2 },
  { id: "articles", label: "Insights articles", icon: FileText },
  { id: "statistics", label: "Statistics", icon: BarChart3 },
] as const;

type Tab = (typeof tabs)[number]["id"];
type Panel =
  | { kind: "property"; item?: Property }
  | { kind: "article"; item?: BlogPost }
  | { kind: "delete"; type: "property" | "article"; id: string; title: string }
  | { kind: "reset" };

const outlineButton = "inline-flex min-h-10 items-center justify-center gap-2 rounded-[2px] border border-rule-strong bg-surface px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink";
const primaryButton = "inline-flex min-h-10 items-center justify-center gap-2 rounded-[2px] bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover";
const iconButton = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] text-ink-secondary transition-colors hover:bg-surface-tint hover:text-ink sm:h-9 sm:w-9";
const inputClass = "w-full rounded-[2px] border border-rule-strong bg-surface px-3 py-2.5 text-base text-ink placeholder:text-ink-muted focus:border-accent sm:text-sm";

function Modal({ title, children, onClose, wide, headingAs = "h2" }: {
  title: string;
  children: ReactNode;
  onClose?: () => void;
  wide?: boolean;
  headingAs?: "h1" | "h2";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const Heading = headingAs;
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="admin-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
      className={"fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] overflow-auto rounded-[2px] border border-rule bg-surface text-ink shadow-[0_8px_24px_rgba(20,20,20,0.10)] backdrop:bg-ink/15 " + (wide ? "max-w-3xl" : "max-w-md")}
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-rule bg-surface px-6 py-4 sm:px-8 sm:py-5">
        <Heading id="admin-dialog-title" className="font-serif text-2xl leading-tight sm:text-3xl">{title}</Heading>
        {onClose && (
          <button type="button" className={iconButton} onClick={onClose} aria-label="Close dialog">
            <X size={19} aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="p-6 sm:p-8">
        {children}
      </div>
    </dialog>
  );
}

function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get("username") !== "admin" || data.get("password") !== "250521") {
      setError(true);
      return;
    }
    onLogin();
  }

  return (
    <main className="flex-1 bg-canvas">
      <div className="mx-auto max-w-[1360px] px-5 pt-5 sm:px-8 lg:px-12">
        <BrandLogo />
      </div>
      <Modal title="Admin sign-in" headingAs="h1">
        <p className="mb-6 flex items-center gap-2 text-sm text-ink-muted">
          <LockKeyhole size={15} aria-hidden="true" /> Premium East8 demo workspace
        </p>
        <form onSubmit={signIn} onChange={() => setError(false)} className="space-y-4">
          <label className="grid gap-1.5 text-sm font-semibold" htmlFor="admin-username">
            Username
            <input id="admin-username" name="username" required autoComplete="username" className={inputClass} />
          </label>
          <div className="grid gap-1.5">
            <label htmlFor="admin-password" className="text-sm font-semibold">Password</label>
            <div className="relative">
              <input id="admin-password" name="password" type={showPassword ? "text" : "password"} required autoComplete="current-password" className={inputClass + " pr-11"} />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className={iconButton + " absolute inset-y-0 right-1 my-auto"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>
          {error && <p role="alert" className="text-sm text-red-800">Incorrect username or password.</p>}
          <button type="submit" className={primaryButton + " mt-2 w-full"}>Sign in</button>
        </form>
      </Modal>
    </main>
  );
}

interface ContentRow {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  detail: string;
  label: string;
}

function ContentList({ rows, type, onEdit, onDelete }: {
  rows: ContentRow[];
  type: "property" | "article";
  onEdit: (id: string) => void;
  onDelete: (id: string, title: string) => void;
}) {
  if (!rows.length) {
    return <p className="px-5 py-14 text-center text-sm text-ink-muted">No matching {type === "property" ? "properties" : "articles"}.</p>;
  }

  const columns = "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 sm:grid-cols-[minmax(12rem,1fr)_minmax(6rem,0.34fr)_minmax(6rem,0.32fr)_auto] sm:gap-x-5";
  return (
    <>
      <div aria-hidden="true" className={columns + " hidden bg-canvas px-5 py-3 text-xs font-semibold text-ink-muted sm:grid"}>
        <span>{type === "property" ? "Property" : "Article"}</span>
        <span>{type === "property" ? "Price" : "Published"}</span>
        <span>{type === "property" ? "Status" : "Category"}</span>
        <span className="pr-1 text-right">Actions</span>
      </div>
      <ul className="divide-y divide-rule border-t border-rule">
        {rows.map((entry) => (
          <li key={entry.id} className={columns + " px-4 py-3.5 sm:px-5"}>
            <div className="flex min-w-0 items-center gap-3">
              <Image src={entry.image} alt="" width={60} height={44} className="hidden h-11 w-[60px] shrink-0 rounded-[2px] object-cover sm:block" />
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug text-ink">{entry.title}</p>
                <p className="mt-1 text-xs text-ink-muted">{entry.subtitle}</p>
              </div>
            </div>
            <span className="row-start-2 text-xs tabular-dossier text-ink-secondary sm:row-auto sm:text-sm">{entry.detail}</span>
            <span className="row-start-2 justify-self-end rounded-[2px] border border-rule bg-canvas px-2 py-1 text-xs text-ink-secondary sm:row-auto sm:justify-self-start">{entry.label}</span>
            <div className="col-start-2 row-start-1 flex justify-end sm:col-start-4 sm:row-auto">
              <Link href={entry.href} aria-label={"View " + entry.title} className={iconButton}>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <button type="button" aria-label={"Edit " + entry.title} className={iconButton} onClick={() => onEdit(entry.id)}>
                <Pencil size={15} aria-hidden="true" />
              </button>
              <button type="button" aria-label={"Delete " + entry.title} className={iconButton + " hover:text-red-800"} onClick={() => onDelete(entry.id, entry.title)}>
                <Trash2 size={16} aria-hidden="true" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function Statistics({ properties, articles }: { properties: Property[]; articles: BlogPost[] }) {
  const countryTotals = COUNTRIES.map((country) => ({
    code: country.code,
    name: country.name,
    count: properties.filter((item) => item.country === country.code).length,
  }));

  return (
    <section aria-labelledby="statistics-heading" className="space-y-7">
      <div>
        <h2 id="statistics-heading" className="font-serif text-3xl text-ink">Statistics</h2>
        <p className="mt-2 text-sm text-ink-muted">Live content totals and a place for future search performance metrics.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[2px] border border-rule bg-surface p-5">
          <p className="text-sm text-ink-muted">Properties</p>
          <p className="tabular-dossier mt-2 font-serif text-3xl text-ink">{properties.length}</p>
        </div>
        <div className="rounded-[2px] border border-rule bg-surface p-5">
          <p className="text-sm text-ink-muted">Insight articles</p>
          <p className="tabular-dossier mt-2 font-serif text-3xl text-ink">{articles.length}</p>
        </div>
      </div>
      <section className="rounded-[2px] border border-rule bg-surface p-5 sm:p-6">
        <h3 className="font-serif text-2xl">Portfolio by market</h3>
        <p className="mt-1 text-sm text-ink-muted">Active listings per corridor in the current catalog.</p>
        <dl className="mt-5 grid gap-5 border-t border-rule pt-5 sm:grid-cols-3">
          {countryTotals.map(({ code, name, count }) => (
            <div key={code}>
              <dt className="text-sm text-ink-secondary">{name}</dt>
              <dd className="tabular-dossier mt-1 font-serif text-2xl text-ink">{count}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="rounded-[2px] border border-rule bg-surface p-5 sm:p-6">
        <h3 className="font-serif text-2xl">Search performance</h3>
        <p className="mt-1 text-sm text-ink-muted">Metrics will appear when search analytics are connected.</p>
        <dl className="mt-5 grid gap-5 border-t border-rule pt-5 sm:grid-cols-3">
          {["Organic clicks", "Search impressions", "Indexed pages"].map((label) => (
            <div key={label}>
              <dt className="text-sm text-ink-secondary">{label}</dt>
              <dd className="mt-1 text-sm text-ink-muted">No data</dd>
            </div>
          ))}
        </dl>
      </section>
    </section>
  );
}

export function AdminDashboard() {
  const {
    properties,
    articles,
    hasChanges,
    saveProperty,
    saveArticle,
    deleteProperty,
    deleteArticle,
    resetDemo,
    ready,
  } = useDemoContent();
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("properties");
  const [search, setSearch] = useState("");
  const [panel, setPanel] = useState<Panel | null>(null);
  const [message, setMessage] = useState("");
  const [modalError, setModalError] = useState("");
  const { containerRef, registerItem, rect, animate } = useSlidingIndicator(
    signedIn && ready ? activeTab : null,
  );

  useEffect(() => {
    try {
      setSignedIn(sessionStorage.getItem(SESSION_KEY) === "active");
    } catch {
      setSignedIn(false);
    }
  }, []);

  function setSession(active: boolean) {
    try {
      if (active) sessionStorage.setItem(SESSION_KEY, "active");
      else sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // The demo can still be opened for this page view.
    }
    setSignedIn(active);
  }

  function showPanel(next: Panel | null) {
    setModalError("");
    setPanel(next);
  }

  function complete(action: () => void, success: string) {
    try {
      action();
      showPanel(null);
      setMessage(success);
    } catch (error) {
      setModalError(error instanceof Error ? error.message : "The change could not be saved.");
    }
  }

  if (signedIn === null || !ready) return <main className="flex-1 bg-canvas" aria-busy="true" />;
  if (!signedIn) return <AdminLogin onLogin={() => setSession(true)} />;

  const isProperty = activeTab === "properties";
  const type = isProperty ? "property" : "article";
  const query = search.trim().toLocaleLowerCase();
  const rows: ContentRow[] = isProperty
    ? properties.map((item) => ({
        id: item.id,
        title: item.title,
        subtitle: [item.referenceCode, item.city, COUNTRIES.find(({ code }) => code === item.country)?.shortLabel].filter(Boolean).join(" · "),
        image: item.images[0],
        href: getPropertyHref(item.slug),
        detail: formatPriceEur(item.priceEur, item.transactionType),
        label: STATUS_LABELS[item.status],
      }))
    : articles.map((item) => ({
        id: item.id, title: item.title, subtitle: item.author, image: item.coverImage,
        href: getArticleHref(item.slug), detail: formatDate(item.publishedAt), label: item.category,
      }));
  const filteredRows = rows.filter(({ title, subtitle, label }) =>
    [title, subtitle, label].some((value) => value.toLocaleLowerCase().includes(query)),
  );

  return (
    <main className="flex-1 bg-canvas text-ink">
      <header className="border-b border-rule bg-surface">
        <div className="mx-auto flex min-h-20 max-w-[1360px] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-12">
          <BrandLogo />
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {hasChanges && (
              <button type="button" className={outlineButton} onClick={() => showPanel({ kind: "reset" })}>
                <RotateCcw size={15} aria-hidden="true" /> Reset demo
              </button>
            )}
            <Link href="/" className={outlineButton}>View site <ArrowUpRight size={15} aria-hidden="true" /></Link>
            <button type="button" className={outlineButton} onClick={() => setSession(false)}><LogOut size={15} aria-hidden="true" /> Sign out</button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1360px] px-5 pb-16 pt-9 sm:px-8 sm:pt-12 lg:px-12">
        <h1 className="font-serif text-4xl leading-tight sm:text-5xl">Content dashboard</h1>
        <p className="mt-2 text-sm text-ink-muted">Demo changes are saved as JSON in this browser and reflected immediately on the site.</p>
        <div
          ref={containerRef}
          role="tablist"
          aria-label="Dashboard sections"
          className="no-scrollbar relative mt-7 flex flex-nowrap gap-x-4 overflow-x-auto whitespace-nowrap border-b border-rule sm:gap-x-7"
        >
          {tabs.map(({ id, label, icon: Icon }) => {
            const active = id === activeTab;
            return (
              <button
                type="button"
                key={id}
                ref={registerItem(id)}
                role="tab"
                aria-selected={active}
                onClick={() => { setActiveTab(id); setSearch(""); setMessage(""); }}
                className={"inline-flex min-h-11 shrink-0 items-center gap-2 pb-2.5 pt-2 text-sm font-semibold transition-colors duration-200 " + (active ? "text-ink" : "text-ink-muted hover:text-ink")}
              >
                <Icon size={16} aria-hidden="true" /> {label}
              </button>
            );
          })}
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${rect.left}px, 0, 0)`,
              width: `${rect.width}px`,
              opacity: rect.visible ? 1 : 0,
            }}
            className={`pointer-events-none absolute bottom-0 left-0 h-[2px] bg-accent ${
              animate
                ? "transition-[transform,width,opacity] duration-[220ms] dossier-ease motion-reduce:transition-[opacity] motion-reduce:duration-150"
                : ""
            }`}
          />
        </div>

        <div key={activeTab} className="animate-content-swap mt-7">
          {message && <p role="status" className="mb-4 border-l-2 border-accent bg-surface px-3 py-2 text-sm text-ink-secondary">{message}</p>}
          {activeTab === "statistics" ? (
            <Statistics properties={properties} articles={articles} />
          ) : (
            <section aria-labelledby="content-list-heading" className="overflow-hidden rounded-[2px] border border-rule bg-surface">
              <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <h2 id="content-list-heading" className="font-serif text-3xl">{isProperty ? "Properties" : "Insights articles"}</h2>
                  <p className="mt-1 text-sm text-ink-muted">{filteredRows.length} {query && "of " + rows.length + " "}{isProperty ? "properties" : "articles"}</p>
                </div>
                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
                  <div className="relative w-full sm:w-auto">
                    <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                    <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} aria-label={"Search " + (isProperty ? "properties" : "articles")} placeholder={isProperty ? "Search properties" : "Search articles"} className={inputClass + " sm:min-w-52 pl-9"} />
                  </div>
                  <button type="button" onClick={() => showPanel({ kind: type })} className={primaryButton + " w-full sm:w-auto"}><Plus size={17} aria-hidden="true" /> {isProperty ? "Add property" : "Add article"}</button>
                </div>
              </div>
              <ContentList
                rows={filteredRows}
                type={type}
                onEdit={(id) => {
                  if (isProperty) showPanel({ kind: "property", item: properties.find((item) => item.id === id) });
                  else showPanel({ kind: "article", item: articles.find((item) => item.id === id) });
                }}
                onDelete={(id, title) => showPanel({ kind: "delete", type, id, title })}
              />
            </section>
          )}
        </div>
      </div>

      {panel && (
        <Modal
          title={
            panel.kind === "reset"
              ? "Reset demo data?"
              : panel.kind === "delete"
                ? "Delete " + panel.type + "?"
                : (panel.item ? "Edit " : "Add ") + panel.kind
          }
          onClose={() => showPanel(null)}
          wide={panel.kind === "property" || panel.kind === "article"}
        >
          {modalError && <p role="alert" className="mb-4 rounded-[2px] border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{modalError}</p>}
          {panel.kind === "property" && (
            <PropertyForm key={panel.item?.id ?? "new-property"} property={panel.item} onCancel={() => showPanel(null)} onSave={(item) => complete(() => saveProperty(item), "Property saved.")} />
          )}
          {panel.kind === "article" && (
            <ArticleForm key={panel.item?.id ?? "new-article"} article={panel.item} onCancel={() => showPanel(null)} onSave={(item) => complete(() => saveArticle(item), "Article saved.")} />
          )}
          {panel.kind === "delete" && (
            <>
              <p className="text-sm leading-relaxed text-ink-secondary"><strong>{panel.title}</strong> will be removed from this browser’s demo.</p>
              <div className="mt-6 flex justify-end gap-3">
                <button type="button" className={outlineButton} onClick={() => showPanel(null)}>Cancel</button>
                <button
                  type="button"
                  className="inline-flex min-h-10 items-center rounded-[2px] bg-red-800 px-4 py-2 text-sm font-semibold text-white hover:bg-red-900"
                  onClick={() => complete(
                    () => (panel.type === "property" ? deleteProperty : deleteArticle)(panel.id),
                    panel.type === "property" ? "Property deleted." : "Article deleted.",
                  )}
                >
                  Delete {panel.type}
                </button>
              </div>
            </>
          )}
          {panel.kind === "reset" && (
            <>
              <p className="text-sm leading-relaxed text-ink-secondary">All added, edited, and deleted properties and articles stored in this browser will be restored to the default demo catalog.</p>
              <div className="mt-6 flex justify-end gap-3">
                <button type="button" className={outlineButton} onClick={() => showPanel(null)}>Cancel</button>
                <button
                  type="button"
                  className={primaryButton}
                  onClick={() => complete(() => resetDemo(), "Demo catalog restored to defaults.")}
                >
                  Reset demo
                </button>
              </div>
            </>
          )}
        </Modal>
      )}
    </main>
  );
}
