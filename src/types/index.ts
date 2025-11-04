export * from './fhir';

export type UserRole = 
  | 'admin'
  | 'pendaftaran'
  | 'perawat'
  | 'dokter'
  | 'apoteker'
  | 'laboran'
  | 'radiologi'
  | 'kasir'
  | 'manajer-mutu';

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  permissions: string[];
  departmentId?: string;
  email?: string;
  phone?: string;
}

export interface Patient {
  id: string;
  medicalRecordNumber: string;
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
  allergies?: Allergy[];
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
}

export interface Allergy {
  id: string;
  substance: string;
  reaction: string;
  severity: 'mild' | 'moderate' | 'severe';
  recordedDate: string;
}

export interface Encounter {
  id: string;
  patientId: string;
  encounterNumber: string;
  type: 'rawat-jalan' | 'igd' | 'rawat-inap';
  status: 'planned' | 'arrived' | 'triaged' | 'in-progress' | 'finished' | 'cancelled';
  queueNumber?: string;
  departmentId: string;
  departmentName: string;
  doctorId?: string;
  doctorName?: string;
  admissionDate: string;
  dischargeDate?: string;
  bpjsSep?: string;
  insuranceType?: 'bpjs' | 'umum' | 'asuransi-lain';
  insuranceClass?: string;
  chiefComplaint?: string;
  diagnosis?: Diagnosis[];
}

export interface Diagnosis {
  id: string;
  code: string;
  display: string;
  type: 'primary' | 'secondary';
  recordedDate: string;
}

export interface VitalSign {
  id: string;
  encounterId: string;
  recordedDateTime: string;
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  heartRate?: number;
  respiratoryRate?: number;
  temperature?: number;
  oxygenSaturation?: number;
  weight?: number;
  height?: number;
  bmi?: number;
  painScore?: number;
  recordedBy: string;
}

export interface TriageAssessment {
  id: string;
  encounterId: string;
  level: '1' | '2' | '3' | '4' | '5';
  levelName: string;
  chiefComplaint: string;
  vitalSigns: VitalSign;
  consciousness?: string;
  airway?: string;
  breathing?: string;
  circulation?: string;
  priority: 'resusitasi' | 'emergensi' | 'urgent' | 'semi-urgent' | 'non-urgent';
  assessedBy: string;
  assessedDateTime: string;
}

export interface SOAP {
  id: string;
  encounterId: string;
  subjective?: string;
  objective?: string;
  assessment?: string;
  plan?: string;
  diagnoses?: Diagnosis[];
  createdBy: string;
  createdDateTime: string;
  lastModified?: string;
  status: 'draft' | 'final';
}

export interface Order {
  id: string;
  encounterId: string;
  patientId: string;
  type: 'lab' | 'radiologi' | 'medication' | 'procedure';
  orderableId: string;
  orderableName: string;
  status: 'pending' | 'accepted' | 'in-progress' | 'completed' | 'cancelled';
  priority: 'routine' | 'urgent' | 'stat';
  orderedBy: string;
  orderedDateTime: string;
  instruction?: string;
  quantity?: number;
  frequency?: string;
}

export interface LabOrder extends Order {
  type: 'lab';
  specimenType?: string;
  specimenCollectedDateTime?: string;
  results?: LabResult[];
}

export interface LabResult {
  id: string;
  orderId: string;
  parameterCode: string;
  parameterName: string;
  value: string | number;
  unit?: string;
  referenceRange?: string;
  flag?: 'normal' | 'low' | 'high' | 'critical';
  status: 'preliminary' | 'final' | 'corrected';
  verifiedBy?: string;
  verifiedDateTime?: string;
}

export interface RadiologyOrder extends Order {
  type: 'radiologi';
  modalityType?: string;
  studyInstanceUID?: string;
  dicomViewerUrl?: string;
  report?: string;
  reportedBy?: string;
  reportedDateTime?: string;
  keyImages?: string[];
}

export interface MedicationOrder extends Order {
  type: 'medication';
  dosage?: string;
  route?: string;
  frequency?: string;
  duration?: string;
  substituted?: boolean;
  substitutionReason?: string;
  dispenseStatus?: 'pending' | 'dispensed' | 'cancelled';
  dispensedBy?: string;
  dispensedDateTime?: string;
  counselingNote?: string;
}

export interface BillItem {
  id: string;
  encounterId: string;
  itemType: 'consultation' | 'procedure' | 'medication' | 'lab' | 'radiology' | 'room' | 'other';
  itemCode: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  discount?: number;
  total: number;
  insuranceCovered?: boolean;
}

export interface Bill {
  id: string;
  encounterId: string;
  patientId: string;
  billNumber: string;
  items: BillItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  insuranceCoverage: number;
  patientPayment: number;
  status: 'draft' | 'finalized' | 'paid' | 'partially-paid' | 'cancelled';
  paymentMethod?: 'cash' | 'transfer' | 'card' | 'bpjs';
  createdDateTime: string;
  paidDateTime?: string;
}

export interface Claim {
  id: string;
  encounterId: string;
  patientId: string;
  claimNumber: string;
  type: 'bpjs-vclaim' | 'inacbg';
  status: 'draft' | 'submitted' | 'accepted' | 'rejected' | 'paid';
  sepNumber?: string;
  diagnoses: Diagnosis[];
  procedures?: Array<{
    code: string;
    display: string;
  }>;
  totalClaim: number;
  approvedAmount?: number;
  rejectionReason?: string;
  submittedDateTime?: string;
  processedDateTime?: string;
}

export interface Referral {
  id: string;
  encounterId: string;
  patientId: string;
  type: 'internal' | 'external';
  fromDepartment: string;
  toDepartment?: string;
  toFacility?: string;
  reason: string;
  summary: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  referredBy: string;
  referredDateTime: string;
  responseDateTime?: string;
  responseNote?: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  resourceType: string;
  resourceId: string;
  changes?: Record<string, unknown>;
  timestamp: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface QualityIndicator {
  id: string;
  name: string;
  category: 'clinical' | 'operational' | 'patient-safety';
  value: number;
  target: number;
  unit: string;
  period: string;
  status: 'below-target' | 'on-target' | 'above-target';
}

export interface BPJSEligibility {
  cardNumber: string;
  name: string;
  gender: string;
  birthDate: string;
  insuranceClass: string;
  insuranceType: string;
  providerName: string;
  isActive: boolean;
  remainingQuota?: number;
}

export interface BPJSSEPRequest {
  cardNumber: string;
  encounterDate: string;
  referralNumber?: string;
  referralDate?: string;
  diagnosisCode: string;
  departmentCode: string;
  insuranceClass: string;
  cob?: boolean;
}

export interface BPJSSEPResponse {
  sepNumber: string;
  cardNumber: string;
  name: string;
  insuranceClass: string;
  diagnosisCode: string;
  departmentCode: string;
  encounterDate: string;
  createdDateTime: string;
}

export interface DICOMStudy {
  studyInstanceUID: string;
  patientId: string;
  patientName: string;
  studyDate: string;
  studyDescription?: string;
  modality: string;
  numberOfSeries: number;
  numberOfInstances: number;
  accessionNumber?: string;
  referringPhysician?: string;
  viewerUrl?: string;
}
