import { create } from 'zustand';

const STORAGE_KEY = 'apex-training-planner-v1';

interface StoredPlannerPayload {
  /** Csak az ismétlődő/esemény azonosítók és megjelenítési beállítások kerülnek mentésre. */
  selectedOccurrenceIds: string[];
  preferredView: 'weekly' | 'daily';
  persistenceEnabled: boolean;
}

interface PlannerState extends StoredPlannerPayload {
  toggleOccurrence: (occurrenceId: string) => void;
  setSelectedOccurrences: (ids: string[]) => void;
  clearPlan: () => void;
  setPreferredView: (view: 'weekly' | 'daily') => void;
  setPersistenceEnabled: (enabled: boolean) => void;
  hydrateFromStorage: () => void;
}

function readStoredPlannerPayload(): StoredPlannerPayload {
  if (typeof window === 'undefined') {
    return { selectedOccurrenceIds: [], preferredView: 'weekly', persistenceEnabled: false };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { selectedOccurrenceIds: [], preferredView: 'weekly', persistenceEnabled: false };
    }
    const parsed = JSON.parse(raw) as Partial<StoredPlannerPayload>;
    if (!parsed.persistenceEnabled) {
      return { selectedOccurrenceIds: [], preferredView: 'weekly', persistenceEnabled: false };
    }
    return {
      selectedOccurrenceIds: Array.isArray(parsed.selectedOccurrenceIds)
        ? parsed.selectedOccurrenceIds.filter((x): x is string => typeof x === 'string')
        : [],
      preferredView: parsed.preferredView === 'daily' ? 'daily' : 'weekly',
      persistenceEnabled: true,
    };
  } catch {
    return { selectedOccurrenceIds: [], preferredView: 'weekly', persistenceEnabled: false };
  }
}

function persistIfEnabled(state: StoredPlannerPayload) {
  if (typeof window === 'undefined') return;
  try {
    if (!state.persistenceEnabled) {
      window.localStorage.removeItem(STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        selectedOccurrenceIds: state.selectedOccurrenceIds,
        preferredView: state.preferredView,
        persistenceEnabled: true,
      })
    );
  } catch {
    // Ha a tárhely tiltott, csendben figyelmen kívül hagyjuk.
  }
}

// A tárolt állapotot csak hydration után töltjük be, hogy a szerver- és a kliensoldali
// első render ugyanazt az üres alapállapotot lássa.
const initial: StoredPlannerPayload = {
  selectedOccurrenceIds: [],
  preferredView: 'weekly',
  persistenceEnabled: false,
};

// Megosztott állapot a személyes heti edzéstervezőhöz (LocalStorage opcióval).
export const usePlannerStore = create<PlannerState>((set, get) => ({
  ...initial,
  hydrateFromStorage: () => {
    set(readStoredPlannerPayload());
  },
  toggleOccurrence: (occurrenceId) => {
    const current = get().selectedOccurrenceIds;
    const next = current.includes(occurrenceId)
      ? current.filter((id) => id !== occurrenceId)
      : [...current, occurrenceId];
    set({ selectedOccurrenceIds: next });
    persistIfEnabled({ ...get(), selectedOccurrenceIds: next });
  },
  setSelectedOccurrences: (ids) => {
    set({ selectedOccurrenceIds: ids });
    persistIfEnabled({ ...get(), selectedOccurrenceIds: ids });
  },
  clearPlan: () => {
    set({ selectedOccurrenceIds: [] });
    persistIfEnabled({ ...get(), selectedOccurrenceIds: [] });
  },
  setPreferredView: (preferredView) => {
    set({ preferredView });
    persistIfEnabled({ ...get(), preferredView });
  },
  setPersistenceEnabled: (persistenceEnabled) => {
    set({ persistenceEnabled });
    persistIfEnabled({ ...get(), persistenceEnabled });
  },
}));
