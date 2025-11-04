import axios from 'axios';
import {
  FHIRPatient,
  FHIREncounter,
  FHIRObservation,
  FHIRDiagnosticReport,
  FHIRMedicationRequest,
  FHIRProcedure,
  FHIRClaim,
  FHIRCondition,
  FHIRAllergyIntolerance,
} from '@/types/fhir';

const fhirApi = axios.create({
  baseURL: '/fhir',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/fhir+json',
    Accept: 'application/fhir+json',
  },
});

export const fhirService = {
  getPatient: async (id: string): Promise<FHIRPatient> => {
    const response = await fhirApi.get<FHIRPatient>(`/Patient/${id}`);
    return response.data;
  },

  searchPatients: async (params: Record<string, string>): Promise<FHIRPatient[]> => {
    const response = await fhirApi.get<{ entry?: Array<{ resource: FHIRPatient }> }>(
      '/Patient',
      { params }
    );
    return response.data.entry?.map((e) => e.resource) || [];
  },

  createPatient: async (patient: FHIRPatient): Promise<FHIRPatient> => {
    const response = await fhirApi.post<FHIRPatient>('/Patient', patient);
    return response.data;
  },

  getEncounter: async (id: string): Promise<FHIREncounter> => {
    const response = await fhirApi.get<FHIREncounter>(`/Encounter/${id}`);
    return response.data;
  },

  createEncounter: async (encounter: FHIREncounter): Promise<FHIREncounter> => {
    const response = await fhirApi.post<FHIREncounter>('/Encounter', encounter);
    return response.data;
  },

  getObservations: async (
    patientId: string,
    encounterId?: string
  ): Promise<FHIRObservation[]> => {
    const params: Record<string, string> = { patient: patientId };
    if (encounterId) params.encounter = encounterId;
    const response = await fhirApi.get<{ entry?: Array<{ resource: FHIRObservation }> }>(
      '/Observation',
      { params }
    );
    return response.data.entry?.map((e) => e.resource) || [];
  },

  createObservation: async (observation: FHIRObservation): Promise<FHIRObservation> => {
    const response = await fhirApi.post<FHIRObservation>('/Observation', observation);
    return response.data;
  },

  getDiagnosticReports: async (
    patientId: string,
    encounterId?: string
  ): Promise<FHIRDiagnosticReport[]> => {
    const params: Record<string, string> = { patient: patientId };
    if (encounterId) params.encounter = encounterId;
    const response = await fhirApi.get<{ entry?: Array<{ resource: FHIRDiagnosticReport }> }>(
      '/DiagnosticReport',
      { params }
    );
    return response.data.entry?.map((e) => e.resource) || [];
  },

  createDiagnosticReport: async (
    report: FHIRDiagnosticReport
  ): Promise<FHIRDiagnosticReport> => {
    const response = await fhirApi.post<FHIRDiagnosticReport>('/DiagnosticReport', report);
    return response.data;
  },

  getMedicationRequests: async (
    patientId: string,
    encounterId?: string
  ): Promise<FHIRMedicationRequest[]> => {
    const params: Record<string, string> = { patient: patientId };
    if (encounterId) params.encounter = encounterId;
    const response = await fhirApi.get<{ entry?: Array<{ resource: FHIRMedicationRequest }> }>(
      '/MedicationRequest',
      { params }
    );
    return response.data.entry?.map((e) => e.resource) || [];
  },

  createMedicationRequest: async (
    request: FHIRMedicationRequest
  ): Promise<FHIRMedicationRequest> => {
    const response = await fhirApi.post<FHIRMedicationRequest>('/MedicationRequest', request);
    return response.data;
  },

  getProcedures: async (
    patientId: string,
    encounterId?: string
  ): Promise<FHIRProcedure[]> => {
    const params: Record<string, string> = { patient: patientId };
    if (encounterId) params.encounter = encounterId;
    const response = await fhirApi.get<{ entry?: Array<{ resource: FHIRProcedure }> }>(
      '/Procedure',
      { params }
    );
    return response.data.entry?.map((e) => e.resource) || [];
  },

  createProcedure: async (procedure: FHIRProcedure): Promise<FHIRProcedure> => {
    const response = await fhirApi.post<FHIRProcedure>('/Procedure', procedure);
    return response.data;
  },

  getClaims: async (patientId: string): Promise<FHIRClaim[]> => {
    const response = await fhirApi.get<{ entry?: Array<{ resource: FHIRClaim }> }>('/Claim', {
      params: { patient: patientId },
    });
    return response.data.entry?.map((e) => e.resource) || [];
  },

  createClaim: async (claim: FHIRClaim): Promise<FHIRClaim> => {
    const response = await fhirApi.post<FHIRClaim>('/Claim', claim);
    return response.data;
  },

  getConditions: async (patientId: string): Promise<FHIRCondition[]> => {
    const response = await fhirApi.get<{ entry?: Array<{ resource: FHIRCondition }> }>(
      '/Condition',
      { params: { patient: patientId } }
    );
    return response.data.entry?.map((e) => e.resource) || [];
  },

  createCondition: async (condition: FHIRCondition): Promise<FHIRCondition> => {
    const response = await fhirApi.post<FHIRCondition>('/Condition', condition);
    return response.data;
  },

  getAllergies: async (patientId: string): Promise<FHIRAllergyIntolerance[]> => {
    const response = await fhirApi.get<{ entry?: Array<{ resource: FHIRAllergyIntolerance }> }>(
      '/AllergyIntolerance',
      { params: { patient: patientId } }
    );
    return response.data.entry?.map((e) => e.resource) || [];
  },

  createAllergy: async (
    allergy: FHIRAllergyIntolerance
  ): Promise<FHIRAllergyIntolerance> => {
    const response = await fhirApi.post<FHIRAllergyIntolerance>('/AllergyIntolerance', allergy);
    return response.data;
  },
};
