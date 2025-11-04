import api from './api';
import { Encounter } from '@/types';

export interface EncounterCreateRequest {
  patientId: string;
  type: 'rawat-jalan' | 'igd' | 'rawat-inap';
  departmentId: string;
  doctorId?: string;
  insuranceType?: 'bpjs' | 'umum' | 'asuransi-lain';
  insuranceClass?: string;
  bpjsSep?: string;
  chiefComplaint?: string;
}

export const encounterService = {
  create: async (encounter: EncounterCreateRequest): Promise<Encounter> => {
    const response = await api.post<Encounter>('/encounters', encounter);
    return response.data;
  },

  getById: async (id: string): Promise<Encounter> => {
    const response = await api.get<Encounter>(`/encounters/${id}`);
    return response.data;
  },

  getByPatient: async (patientId: string): Promise<Encounter[]> => {
    const response = await api.get<Encounter[]>(`/encounters`, {
      params: { patientId },
    });
    return response.data;
  },

  update: async (id: string, data: Partial<Encounter>): Promise<Encounter> => {
    const response = await api.put<Encounter>(`/encounters/${id}`, data);
    return response.data;
  },

  updateStatus: async (
    id: string,
    status: Encounter['status']
  ): Promise<Encounter> => {
    const response = await api.patch<Encounter>(`/encounters/${id}/status`, {
      status,
    });
    return response.data;
  },

  getQueue: async (
    departmentId: string,
    date?: string
  ): Promise<Encounter[]> => {
    const response = await api.get<Encounter[]>('/encounters/queue', {
      params: { departmentId, date },
    });
    return response.data;
  },
};
