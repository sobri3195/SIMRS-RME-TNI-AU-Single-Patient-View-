import api from './api';
import { Patient } from '@/types';

export interface PatientSearchParams {
  query?: string;
  medicalRecordNumber?: string;
  nationalId?: string;
  bpjsNumber?: string;
  name?: string;
  phone?: string;
  limit?: number;
  offset?: number;
}

export interface PatientCreateRequest {
  medicalRecordNumber?: string;
  nationalId?: string;
  bpjsNumber?: string;
  name: string;
  gender: 'male' | 'female';
  birthDate: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  maritalStatus?: string;
  bloodType?: string;
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
}

export const patientService = {
  search: async (params: PatientSearchParams): Promise<Patient[]> => {
    const response = await api.get<Patient[]>('/patients/search', { params });
    return response.data;
  },

  getById: async (id: string): Promise<Patient> => {
    const response = await api.get<Patient>(`/patients/${id}`);
    return response.data;
  },

  create: async (patient: PatientCreateRequest): Promise<Patient> => {
    const response = await api.post<Patient>('/patients', patient);
    return response.data;
  },

  update: async (id: string, patient: Partial<Patient>): Promise<Patient> => {
    const response = await api.put<Patient>(`/patients/${id}`, patient);
    return response.data;
  },

  checkDuplicates: async (
    name: string,
    birthDate: string
  ): Promise<Patient[]> => {
    const response = await api.get<Patient[]>('/patients/check-duplicates', {
      params: { name, birthDate },
    });
    return response.data;
  },
};
