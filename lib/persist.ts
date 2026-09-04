import type { AppState } from "./store";

const STORAGE_KEY = "serviceflow.app.v1";

// Bump when the shape of PERSISTED_KEYS or any of their value types changes,
// so old localStorage payloads are discarded instead of merged in with missing/mismatched fields.
const SCHEMA_VERSION = 2;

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
  "jobSeq",
  "custSeq",
] as const satisfies readonly (keyof AppState)[];

export type PersistedState = Pick<AppState, (typeof PERSISTED_KEYS)[number]>;

const ARRAY_KEYS = [
  "jobs",
  "techs",
  "staff",
  "customers",
  "invoices",
  "services",
  "company",
  "hours",
  "notifs",
] as const satisfies readonly (keyof PersistedState)[];

type StoredPayload = PersistedState & { version: number };

function isValidPayload(value: unknown): value is StoredPayload {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  if (v.version !== SCHEMA_VERSION) return false;
  for (const key of PERSISTED_KEYS) {
    if (!(key in v)) return false;
  }
  for (const key of ARRAY_KEYS) {
    if (!Array.isArray(v[key])) return false;
  }
  if (typeof v.tenantIdx !== "number") return false;
  if (typeof v.role !== "string") return false;
  if (typeof v.invPrefix !== "string" || typeof v.invNext !== "string") return false;
  if (typeof v.jobSeq !== "number" || typeof v.custSeq !== "number") return false;
  if (!v.teamActive || typeof v.teamActive !== "object" || Array.isArray(v.teamActive)) return false;
  return true;
}

export function loadPersisted(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isValidPayload(parsed)) return null;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { version, ...rest } = parsed;
    return rest;
  } catch {
    return null;
  }
}

export function savePersisted(state: AppState) {
  try {
    const patch = { version: SCHEMA_VERSION } as StoredPayload;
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
