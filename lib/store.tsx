"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
} from "react";
import { NOTIF_PREFS_SEED, TENANT_DATA, WORKING_HOURS_SEED } from "./data";
import { loadPersisted, savePersisted } from "./persist";
import { nextSeq } from "./selectors";
import type { CompanyField, NotifPref, WorkingHour } from "./data";
import type { BoardView, Customer, Invoice, Job, Role, ServiceType, StaffMember, Technician } from "./types";

export interface AppState {
  view: BoardView;
  day: number;
  role: Role;
  tenantIdx: number;
  tenantOpen: boolean;
  loading: boolean;
  filterTech: string;
  filterService: string;
  weekOffset: number;
  jobs: Job[];
  techs: Technician[];
  staff: StaffMember[];
  drawerId: string | null;
  hoverKey: string | null;
  dragId: string | null;
  search: string;
  custFilter: string;
  customers: Customer[];
  invFilter: string;
  invoices: Invoice[];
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
  jobSeq: number;
  custSeq: number;
  toast: string;
}

const initialState: AppState = {
  view: "day",
  day: 1,
  role: "Admin",
  tenantIdx: 0,
  tenantOpen: false,
  loading: true,
  filterTech: "all",
  filterService: "all",
  weekOffset: 0,
  jobs: TENANT_DATA[0].jobs,
  techs: TENANT_DATA[0].techs,
  staff: TENANT_DATA[0].staff,
  drawerId: null,
  hoverKey: null,
  dragId: null,
  search: "",
  custFilter: "all",
  customers: TENANT_DATA[0].customers,
  invFilter: "all",
  invoices: TENANT_DATA[0].invoices,
  inviteOpen: false,
  inviteEmail: "",
  inviteRole: "Technician",
  inviteError: "",
  mStep: "today",
  mJobId: "JOB-2419",
  shots: 1,
  sigDrawn: false,
  newService: "",
  services: TENANT_DATA[0].serviceTypes,
  teamActive: {},
  company: TENANT_DATA[0].companyFields,
  hours: WORKING_HOURS_SEED,
  notifs: NOTIF_PREFS_SEED,
  invPrefix: TENANT_DATA[0].invPrefix,
  invNext: TENANT_DATA[0].invNext,
  jobSeq: nextSeq(TENANT_DATA[0].jobs.map((j) => j.id)),
  custSeq: nextSeq(TENANT_DATA[0].customers.map((c) => c.id)),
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
  const [hydrated, setHydrated] = useState(false);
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

  useEffect(() => {
    // Deferred to an effect (not the reducer's lazy initializer) so the first client
    // render matches the server-rendered markup — localStorage isn't available server-side.
    const persisted = loadPersisted();
    if (persisted) set(persisted);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    savePersisted(state);
  }, [state, hydrated]);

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
