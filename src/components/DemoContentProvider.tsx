"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  BLOG_POSTS,
  PROPERTIES,
  type BlogPost,
  type Property,
} from "@/data/mock-data";

type ContentChanges<T> = Record<string, T | null>;

interface DemoChanges {
  properties: ContentChanges<Property>;
  articles: ContentChanges<BlogPost>;
}

interface DemoContent {
  properties: Property[];
  articles: BlogPost[];
  ready: boolean;
  hasChanges: boolean;
  saveProperty: (property: Property) => void;
  saveArticle: (article: BlogPost) => void;
  deleteProperty: (id: string) => void;
  deleteArticle: (id: string) => void;
  resetDemo: () => void;
}

const DemoContentContext = createContext<DemoContent | null>(null);
const STORAGE_KEY = "premium-east8-demo-content-v1";
const CONTENT_CHANGE = "premium-east8-demo-content-change";
const EMPTY_CHANGES: DemoChanges = { properties: {}, articles: {} };

function subscribe(listener: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY || event.key === null) listener();
  }

  window.addEventListener("storage", onStorage);
  window.addEventListener(CONTENT_CHANGE, listener);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CONTENT_CHANGE, listener);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerSnapshot() {
  return undefined;
}

function readChanges(snapshot: string | null | undefined): DemoChanges {
  if (!snapshot) return EMPTY_CHANGES;
  try {
    const changes = JSON.parse(snapshot) as DemoChanges;
    if (
      changes?.properties && typeof changes.properties === "object" &&
      !Array.isArray(changes.properties) &&
      changes?.articles && typeof changes.articles === "object" &&
      !Array.isArray(changes.articles)
    ) {
      return changes;
    }
  } catch {
    return EMPTY_CHANGES;
  }
  return EMPTY_CHANGES;
}

function applyChanges<T extends { id: string }>(
  seed: T[],
  changes: ContentChanges<T>,
): T[] {
  const additions = Object.values(changes).filter(
    (item): item is T => item !== null && !seed.some(({ id }) => id === item.id),
  );
  return [
    ...additions.reverse(),
    ...seed.flatMap((item) => {
      const replacement = changes[item.id];
      return replacement === null ? [] : [replacement ?? item];
    }),
  ];
}

function persist(changes: DemoChanges) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(changes));
  } catch {
    throw new Error("Browser storage is unavailable or full. Your change was not saved.");
  }
  window.dispatchEvent(new Event(CONTENT_CHANGE));
}

function validateSlug(
  item: { id: string; slug: string },
  items: { id: string; slug: string }[],
  seed: { id: string; slug: string }[],
) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) || item.slug === "preview") {
    throw new Error("Enter a URL slug with lowercase letters, numbers, and hyphens.");
  }
  if ([...items, ...seed].some(({ id, slug }) => id !== item.id && slug === item.slug)) {
    throw new Error("This URL slug is already in use.");
  }
}

function saveProperty(property: Property) {
  const changes = readChanges(getSnapshot());
  validateSlug(property, applyChanges(PROPERTIES, changes.properties), PROPERTIES);
  persist({ ...changes, properties: { ...changes.properties, [property.id]: property } });
}

function saveArticle(article: BlogPost) {
  const changes = readChanges(getSnapshot());
  validateSlug(article, applyChanges(BLOG_POSTS, changes.articles), BLOG_POSTS);
  persist({ ...changes, articles: { ...changes.articles, [article.id]: article } });
}

function deleteProperty(id: string) {
  const changes = readChanges(getSnapshot());
  const properties = { ...changes.properties };
  if (PROPERTIES.some((item) => item.id === id)) properties[id] = null;
  else delete properties[id];
  persist({ ...changes, properties });
}

function deleteArticle(id: string) {
  const changes = readChanges(getSnapshot());
  const articles = { ...changes.articles };
  if (BLOG_POSTS.some((item) => item.id === id)) articles[id] = null;
  else delete articles[id];
  persist({ ...changes, articles });
}

function resetDemo() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    throw new Error("Browser storage is unavailable. Demo data could not be reset.");
  }
  window.dispatchEvent(new Event(CONTENT_CHANGE));
}

export function DemoContentProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore<string | null | undefined>(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const value = useMemo(() => {
    const changes = readChanges(snapshot);
    const hasChanges =
      Object.keys(changes.properties).length > 0 ||
      Object.keys(changes.articles).length > 0;
    return {
      properties: applyChanges(PROPERTIES, changes.properties),
      articles: applyChanges(BLOG_POSTS, changes.articles),
      ready: snapshot !== undefined,
      hasChanges,
      saveProperty,
      saveArticle,
      deleteProperty,
      deleteArticle,
      resetDemo,
    };
  }, [snapshot]);

  return <DemoContentContext.Provider value={value}>{children}</DemoContentContext.Provider>;
}

export function useDemoContent() {
  const context = useContext(DemoContentContext);
  if (!context) throw new Error("DemoContentProvider is missing.");
  return context;
}
