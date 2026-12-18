/**
 * Remembers the projects page view (category filter, page, scroll position) for
 * the current browser tab, so coming back from a project lands exactly where
 * the visitor left off.
 *
 * Filter and page live in a tiny external store backed by sessionStorage and
 * read with useSyncExternalStore: the server and the hydration pass render the
 * default view, then React switches to the stored one without a mismatch.
 * An in-memory copy keeps things working when storage is blocked.
 */

const VIEW_KEY = "vision-interiors:projects-view";
const SCROLL_KEY = "vision-interiors:projects-scroll";

export type ProjectsView = {
  filter: string;
  page: number;
};

const listeners = new Set<() => void>();
let memoryView: string | null | undefined;

function readStorage(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) {
      window.sessionStorage.removeItem(key);
    } else {
      window.sessionStorage.setItem(key, value);
    }
  } catch {
    // Storage blocked (private mode, disabled site data): the in-memory copy still works.
  }
}

export function subscribeProjectsView(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

/** Raw stored view (a JSON string), or null. Stable between writes, as useSyncExternalStore needs. */
export function getProjectsViewSnapshot(): string | null {
  if (memoryView === undefined) {
    memoryView = readStorage(VIEW_KEY);
  }

  return memoryView;
}

export function getProjectsViewServerSnapshot(): string | null {
  return null;
}

export function parseProjectsView(raw: string | null): Partial<ProjectsView> {
  if (!raw) {
    return {};
  }

  try {
    const value = JSON.parse(raw) as unknown;

    if (typeof value !== "object" || value === null) {
      return {};
    }

    const { filter, page } = value as Record<string, unknown>;

    return {
      filter: typeof filter === "string" ? filter : undefined,
      page: typeof page === "number" && Number.isInteger(page) && page > 0 ? page : undefined,
    };
  } catch {
    return {};
  }
}

export function saveProjectsView(view: ProjectsView) {
  memoryView = JSON.stringify(view);
  writeStorage(VIEW_KEY, memoryView);
  listeners.forEach((listener) => listener());
}

/** Call when leaving for a project, so the return trip restores the scroll position. */
export function saveProjectsScroll() {
  writeStorage(SCROLL_KEY, String(Math.round(window.scrollY)));
}

/** Reads and clears the saved scroll position (one use only). */
export function takeProjectsScroll(): number | null {
  const raw = readStorage(SCROLL_KEY);
  writeStorage(SCROLL_KEY, null);

  const value = raw === null ? Number.NaN : Number(raw);

  return Number.isFinite(value) && value >= 0 ? value : null;
}
