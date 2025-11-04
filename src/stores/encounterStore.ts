import { create } from 'zustand';
import { Encounter } from '@/types';

interface EncounterState {
  activeEncounter: Encounter | null;
  recentEncounters: Encounter[];
  setActiveEncounter: (encounter: Encounter | null) => void;
  addRecentEncounter: (encounter: Encounter) => void;
  clearActiveEncounter: () => void;
}

export const useEncounterStore = create<EncounterState>((set) => ({
  activeEncounter: null,
  recentEncounters: [],

  setActiveEncounter: (encounter) => {
    set({ activeEncounter: encounter });
  },

  addRecentEncounter: (encounter) => {
    set((state) => ({
      recentEncounters: [
        encounter,
        ...state.recentEncounters.filter((e) => e.id !== encounter.id),
      ].slice(0, 10),
    }));
  },

  clearActiveEncounter: () => {
    set({ activeEncounter: null });
  },
}));
