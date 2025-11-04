import api from './api';
import { BPJSEligibility, BPJSSEPRequest, BPJSSEPResponse } from '@/types';

export const bpjsService = {
  checkEligibility: async (cardNumber: string, date: string): Promise<BPJSEligibility> => {
    const response = await api.get<BPJSEligibility>('/bpjs/eligibility', {
      params: { cardNumber, date },
    });
    return response.data;
  },

  createSEP: async (request: BPJSSEPRequest): Promise<BPJSSEPResponse> => {
    const response = await api.post<BPJSSEPResponse>('/bpjs/sep', request);
    return response.data;
  },

  getSEP: async (sepNumber: string): Promise<BPJSSEPResponse> => {
    const response = await api.get<BPJSSEPResponse>(`/bpjs/sep/${sepNumber}`);
    return response.data;
  },

  deleteSEP: async (sepNumber: string, reason: string): Promise<void> => {
    await api.delete(`/bpjs/sep/${sepNumber}`, { data: { reason } });
  },

  updateSEP: async (
    sepNumber: string,
    data: Partial<BPJSSEPRequest>
  ): Promise<BPJSSEPResponse> => {
    const response = await api.put<BPJSSEPResponse>(`/bpjs/sep/${sepNumber}`, data);
    return response.data;
  },

  getReferral: async (referralNumber: string): Promise<unknown> => {
    const response = await api.get(`/bpjs/referral/${referralNumber}`);
    return response.data;
  },
};
