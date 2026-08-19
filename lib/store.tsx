"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useRef,
  type Dispatch,
  type ReactNode,
} from "react";
import { COMPANY_FIELDS_SEED, JOBS_SEED, NOTIF_PREFS_SEED, SERVICE_TYPES, WORKING_HOURS_SEED } from "./data";
import type { CompanyField, NotifPref, WorkingHour } from "./data";
import type { BoardView, Job, Role, Screen, ServiceType } from "./types";

export interface AppState {
  screen: Screen;
  view: BoardView;
  day: number;
  role: Role;
  tenantIdx: number;
  tenantOpen: boolean;
  loading: boolean;
  filterTech: string;
  filterService: string;
  jobs: Job[];
  drawerId: string | null;
  hoverKey: string | null;
  dragId: string | null;
  search: string;
  custFilter: string;
  customerId: string | null;
  invFilter: string;
  invoiceId: string | null;
  inviteOpen: boolean;
  inviteEmail: string;
  inviteRole: Role;
  inviteError: string;
  mStep: string;
  mJobId: string;
  shots: number;
  sigDrawn: boolean;
  newService: string;
  services: ServiceType[];
  teamActive: Record<string, boolean>;
  company: CompanyField[];
  hours: WorkingHour[];
  notifs: NotifPref[];
  invPrefix: string;
  invNext: string;
  toast: string;
}

const initialState: AppState = {
  screen: "schedule",
  view: "day",
  day: 1,
  role: "Admin",
  tenantIdx: 0,
  tenantOpen: false,
  loading: true,
  filterTech: "all",
  filterService: "all",
  jobs: JOBS_SEED,
  drawerId: null,
  hoverKey: null,
  dragId: null,
  search: "",
  custFilter: "all",
  customerId: null,
  invFilter: "all",
  invoiceId: null,
  inviteOpen: false,
  inviteEmail: "",
  inviteRole: "Technician",
  inviteError: "",
  mStep: "today",
  mJobId: "JOB-2419",
  shots: 1,
  sigDrawn: false,
  newService: "",
  services: SERVICE_TYPES,
  teamActive: {},
  company: COMPANY_FIELDS_SEED,
  hours: WORKING_HOURS_SEED,
  notifs: NOTIF_PREFS_SEED,
  invPrefix: "NW-2026-",
  invNext: "0148",
  toast: "",
};

type Action =
  | { type: "set"; patch: Partial<AppState> }
  | { type: "moveJob"; id: string; patch: Partial<Job> }
  | { type: "toggleTeam"; id: string }
  | { type: "removeService"; index: number }
  | { type: "addService"; service: ServiceType }
  | { type: "updateCompanyField"; index: number; value: string }
  | { type: "toggleHour"; index: number }
  | { type: "toggleNotif"; index: number };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "set":
      return { ...state, ...action.patch };
    case "moveJob":
      return {
        ...state,
        jobs: state.jobs.map((j) =>
          j.id === action.id
            ? {
                ...j,
                ...action.patch,
                status: j.status === "unassigned" ? "scheduled" : j.status,
              }
            : j
        ),
      };
    case "toggleTeam":
      return {
        ...state,
        teamActive: { ...state.teamActive, [action.id]: !state.teamActive[action.id] },
      };
    case "removeService":
      return { ...state, services: state.services.filter((_, i) => i !== action.index) };
    case "addService":
      return { ...state, services: [...state.services, action.service], newService: "" };
    case "updateCompanyField":
      return {
        ...state,
        company: state.company.map((f, i) => (i === action.index ? { ...f, value: action.value } : f)),
      };
    case "toggleHour":
      return {
        ...state,
        hours: state.hours.map((w, i) =>
          i === action.index ? { ...w, on: !w.on, hours: !w.on ? "08:00 – 18:00" : "Closed" } : w
        ),
      };
    case "toggleNotif":
      return {
        ...state,
        notifs: state.notifs.map((n, i) => (i === action.index ? { ...n, on: !n.on } : n)),
      };
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: Dispatch<Action>;
  set: (patch: Partial<AppState>) => void;
  moveJob: (id: string, patch: Partial<Job>) => void;
  say: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const set = useCallback((patch: Partial<AppState>) => dispatch({ type: "set", patch }), []);
  const moveJob = useCallback(
    (id: string, patch: Partial<Job>) => dispatch({ type: "moveJob", id, patch }),
    []
  );
  const say = useCallback((msg: string) => {
    set({ toast: msg });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => set({ toast: "" }), 2600);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({ state, dispatch, set, moveJob, say }),
    [state, set, moveJob, say]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
