import { create } from 'zustand';
import { Patient } from '@/types';

interface PatientState {
  selectedPatient: Patient | null;
  searchResults: Patient[];
  setSelectedPatient: (patient: Patient | null) => void;
  setSearchResults: (patients: Patient[]) => void;
  clearSelectedPatient: () => void;
}

export const usePatientStore = create<PatientState>((set) => ({
  selectedPatient: null,
  searchResults: [],

  setSelectedPatient: (patient) => {
    set({ selectedPatient: patient });
  },

  setSearchResults: (patients) => {
    set({ searchResults: patients });
  },

  clearSelectedPatient: () => {
    set({ selectedPatient: null });
  },
}));
