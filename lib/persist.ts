import type { AppState } from "./store";

const STORAGE_KEY = "serviceflow.app.v1";

const PERSISTED_KEYS = [
  "tenantIdx",
  "role",
  "jobs",
  "techs",
  "staff",
  "customers",
  "invoices",
  "services",
  "company",
  "hours",
  "notifs",
  "teamActive",
  "invPrefix",
  "invNext",
] as const satisfies readonly (keyof AppState)[];

export type PersistedState = Pick<AppState, (typeof PERSISTED_KEYS)[number]>;

export function loadPersisted(): Partial<AppState> | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function savePersisted(state: AppState) {
  try {
    const patch = {} as PersistedState;
    for (const key of PERSISTED_KEYS) (patch as Record<string, unknown>)[key] = state[key];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patch));
  } catch {
    // localStorage unavailable (private browsing, quota, etc.) — writes just won't persist.
  }
}

export function clearPersisted() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
