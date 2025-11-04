# FHIR R4 Mapping Guide

## Overview

This document describes the mapping between the SIMRS internal data model and HL7 FHIR R4 resources.

## Resource Mapping

### 1. Patient → FHIR Patient

| SIMRS Field | FHIR Path | Notes |
|-------------|-----------|-------|
| id | Patient.id | UUID |
| medicalRecordNumber | Patient.identifier[0].value | system: "urn:simrs:mrn" |
| nationalId | Patient.identifier[1].value | system: "urn:id:nik" |
| bpjsNumber | Patient.identifier[2].value | system: "urn:id:bpjs" |
| name | Patient.name[0].text | Full name |
| gender | Patient.gender | male/female |
| birthDate | Patient.birthDate | YYYY-MM-DD |
| phone | Patient.telecom[0].value | system: "phone" |
| email | Patient.telecom[1].value | system: "email" |
| address | Patient.address[0].text | Full address |
| city | Patient.address[0].city | City name |
| maritalStatus | Patient.maritalStatus.coding[0].code | FHIR value set |

#### Example

```json
{
  "resourceType": "Patient",
  "id": "patient-001",
  "identifier": [
    {
      "system": "urn:simrs:mrn",
      "value": "RM-001",
      "use": "official"
    },
    {
      "system": "urn:id:nik",
      "value": "3201234567890001"
    },
    {
      "system": "urn:id:bpjs",
      "value": "0001234567890"
    }
  ],
  "active": true,
  "name": [
    {
      "use": "official",
      "text": "John Doe",
      "family": "Doe",
      "given": ["John"]
    }
  ],
  "telecom": [
    {
      "system": "phone",
      "value": "+62812345678",
      "use": "mobile"
    },
    {
      "system": "email",
      "value": "john.doe@example.com"
    }
  ],
  "gender": "male",
  "birthDate": "1980-01-01",
  "address": [
    {
      "use": "home",
      "text": "Jl. Sudirman No. 123, Jakarta",
      "city": "Jakarta",
      "country": "ID"
    }
  ],
  "maritalStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/v3-MaritalStatus",
        "code": "M",
        "display": "Married"
      }
    ]
  }
}
```

### 2. Encounter → FHIR Encounter

| SIMRS Field | FHIR Path | Notes |
|-------------|-----------|-------|
| id | Encounter.id | UUID |
| encounterNumber | Encounter.identifier[0].value | system: "urn:simrs:encounter" |
| status | Encounter.status | planned/arrived/in-progress/finished |
| type | Encounter.class | ambulatory/emergency/inpatient |
| patientId | Encounter.subject.reference | Patient/{id} |
| departmentId | Encounter.serviceProvider.reference | Organization/{id} |
| doctorId | Encounter.participant[0].individual.reference | Practitioner/{id} |
| admissionDate | Encounter.period.start | ISO 8601 |
| dischargeDate | Encounter.period.end | ISO 8601 |
| bpjsSep | Encounter.identifier[1].value | system: "urn:bpjs:sep" |

#### Example

```json
{
  "resourceType": "Encounter",
  "id": "encounter-001",
  "identifier": [
    {
      "system": "urn:simrs:encounter",
      "value": "ENC-2024-001"
    },
    {
      "system": "urn:bpjs:sep",
      "value": "0301R0010124K000001"
    }
  ],
  "status": "in-progress",
  "class": {
    "system": "http://terminology.hl7.org/CodeSystem/v3-ActCode",
    "code": "AMB",
    "display": "ambulatory"
  },
  "type": [
    {
      "coding": [
        {
          "system": "urn:simrs:encounter-type",
          "code": "rawat-jalan",
          "display": "Rawat Jalan"
        }
      ]
    }
  ],
  "subject": {
    "reference": "Patient/patient-001"
  },
  "participant": [
    {
      "type": [
        {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/v3-ParticipationType",
              "code": "PPRF",
              "display": "primary performer"
            }
          ]
        }
      ],
      "individual": {
        "reference": "Practitioner/doctor-001"
      }
    }
  ],
  "period": {
    "start": "2024-01-15T08:30:00+07:00"
  },
  "serviceProvider": {
    "reference": "Organization/poli-umum"
  }
}
```

### 3. Vital Signs → FHIR Observation

| SIMRS Field | FHIR Path | LOINC Code | Unit |
|-------------|-----------|------------|------|
| bloodPressureSystolic | Observation.component[0].valueQuantity.value | 8480-6 | mmHg |
| bloodPressureDiastolic | Observation.component[1].valueQuantity.value | 8462-4 | mmHg |
| heartRate | Observation.valueQuantity.value | 8867-4 | /min |
| respiratoryRate | Observation.valueQuantity.value | 9279-1 | /min |
| temperature | Observation.valueQuantity.value | 8310-5 | Cel |
| oxygenSaturation | Observation.valueQuantity.value | 2708-6 | % |
| weight | Observation.valueQuantity.value | 29463-7 | kg |
| height | Observation.valueQuantity.value | 8302-2 | cm |

#### Example - Blood Pressure

```json
{
  "resourceType": "Observation",
  "id": "bp-001",
  "status": "final",
  "category": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/observation-category",
          "code": "vital-signs",
          "display": "Vital Signs"
        }
      ]
    }
  ],
  "code": {
    "coding": [
      {
        "system": "http://loinc.org",
        "code": "85354-9",
        "display": "Blood pressure panel"
      }
    ]
  },
  "subject": {
    "reference": "Patient/patient-001"
  },
  "encounter": {
    "reference": "Encounter/encounter-001"
  },
  "effectiveDateTime": "2024-01-15T08:35:00+07:00",
  "performer": [
    {
      "reference": "Practitioner/nurse-001"
    }
  ],
  "component": [
    {
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "8480-6",
            "display": "Systolic blood pressure"
          }
        ]
      },
      "valueQuantity": {
        "value": 120,
        "unit": "mmHg",
        "system": "http://unitsofmeasure.org",
        "code": "mm[Hg]"
      }
    },
    {
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "8462-4",
            "display": "Diastolic blood pressure"
          }
        ]
      },
      "valueQuantity": {
        "value": 80,
        "unit": "mmHg",
        "system": "http://unitsofmeasure.org",
        "code": "mm[Hg]"
      }
    }
  ]
}
```

### 4. Lab Result → FHIR DiagnosticReport + Observation

#### DiagnosticReport

```json
{
  "resourceType": "DiagnosticReport",
  "id": "lab-report-001",
  "identifier": [
    {
      "system": "urn:simrs:lab-order",
      "value": "LAB-2024-001"
    }
  ],
  "status": "final",
  "category": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
          "code": "LAB",
          "display": "Laboratory"
        }
      ]
    }
  ],
  "code": {
    "coding": [
      {
        "system": "http://loinc.org",
        "code": "58410-2",
        "display": "Complete blood count (hemogram) panel"
      }
    ],
    "text": "Darah Lengkap"
  },
  "subject": {
    "reference": "Patient/patient-001"
  },
  "encounter": {
    "reference": "Encounter/encounter-001"
  },
  "effectiveDateTime": "2024-01-15T09:00:00+07:00",
  "issued": "2024-01-15T11:30:00+07:00",
  "performer": [
    {
      "reference": "Practitioner/laboran-001"
    }
  ],
  "result": [
    {
      "reference": "Observation/hb-001"
    },
    {
      "reference": "Observation/wbc-001"
    },
    {
      "reference": "Observation/plt-001"
    }
  ],
  "conclusion": "Hemoglobin dalam batas normal. Leukosit dan trombosit dalam batas normal."
}
```

#### Lab Observation (Hemoglobin)

```json
{
  "resourceType": "Observation",
  "id": "hb-001",
  "status": "final",
  "category": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/observation-category",
          "code": "laboratory",
          "display": "Laboratory"
        }
      ]
    }
  ],
  "code": {
    "coding": [
      {
        "system": "http://loinc.org",
        "code": "718-7",
        "display": "Hemoglobin [Mass/volume] in Blood"
      }
    ],
    "text": "Hemoglobin"
  },
  "subject": {
    "reference": "Patient/patient-001"
  },
  "encounter": {
    "reference": "Encounter/encounter-001"
  },
  "effectiveDateTime": "2024-01-15T09:00:00+07:00",
  "issued": "2024-01-15T11:30:00+07:00",
  "valueQuantity": {
    "value": 14.5,
    "unit": "g/dL",
    "system": "http://unitsofmeasure.org",
    "code": "g/dL"
  },
  "referenceRange": [
    {
      "low": {
        "value": 12,
        "unit": "g/dL"
      },
      "high": {
        "value": 16,
        "unit": "g/dL"
      },
      "text": "Normal range for adult female"
    }
  ],
  "interpretation": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
          "code": "N",
          "display": "Normal"
        }
      ]
    }
  ]
}
```

### 5. Medication → FHIR MedicationRequest

```json
{
  "resourceType": "MedicationRequest",
  "id": "med-request-001",
  "identifier": [
    {
      "system": "urn:simrs:prescription",
      "value": "RX-2024-001"
    }
  ],
  "status": "active",
  "intent": "order",
  "medicationCodeableConcept": {
    "coding": [
      {
        "system": "http://www.whocc.no/atc",
        "code": "J01CA04",
        "display": "Amoxicillin"
      }
    ],
    "text": "Amoxicillin 500mg"
  },
  "subject": {
    "reference": "Patient/patient-001"
  },
  "encounter": {
    "reference": "Encounter/encounter-001"
  },
  "authoredOn": "2024-01-15T10:00:00+07:00",
  "requester": {
    "reference": "Practitioner/doctor-001"
  },
  "dosageInstruction": [
    {
      "sequence": 1,
      "text": "3 kali sehari 1 tablet, sesudah makan, selama 7 hari",
      "timing": {
        "repeat": {
          "frequency": 3,
          "period": 1,
          "periodUnit": "d"
        }
      },
      "route": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "26643006",
            "display": "Oral route"
          }
        ]
      },
      "doseAndRate": [
        {
          "doseQuantity": {
            "value": 1,
            "unit": "tablet",
            "system": "http://unitsofmeasure.org",
            "code": "{tablet}"
          }
        }
      ]
    }
  ],
  "dispenseRequest": {
    "quantity": {
      "value": 21,
      "unit": "tablet"
    },
    "expectedSupplyDuration": {
      "value": 7,
      "unit": "days"
    }
  }
}
```

### 6. Procedure → FHIR Procedure

```json
{
  "resourceType": "Procedure",
  "id": "procedure-001",
  "identifier": [
    {
      "system": "urn:simrs:procedure",
      "value": "PROC-2024-001"
    }
  ],
  "status": "completed",
  "code": {
    "coding": [
      {
        "system": "http://hl7.org/fhir/sid/icd-9-cm",
        "code": "99.04",
        "display": "Transfusion of packed cells"
      }
    ],
    "text": "Transfusi Darah PRC"
  },
  "subject": {
    "reference": "Patient/patient-001"
  },
  "encounter": {
    "reference": "Encounter/encounter-001"
  },
  "performedDateTime": "2024-01-15T14:00:00+07:00",
  "performer": [
    {
      "actor": {
        "reference": "Practitioner/doctor-001"
      },
      "function": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "304292004",
            "display": "Primary operator"
          }
        ]
      }
    }
  ],
  "outcome": {
    "coding": [
      {
        "system": "http://snomed.info/sct",
        "code": "385669000",
        "display": "Successful"
      }
    ],
    "text": "Prosedur berhasil"
  },
  "note": [
    {
      "text": "Transfusi 2 kantong PRC tanpa komplikasi"
    }
  ]
}
```

### 7. Diagnosis → FHIR Condition

```json
{
  "resourceType": "Condition",
  "id": "condition-001",
  "clinicalStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
        "code": "active",
        "display": "Active"
      }
    ]
  },
  "verificationStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/condition-ver-status",
        "code": "confirmed",
        "display": "Confirmed"
      }
    ]
  },
  "category": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/condition-category",
          "code": "encounter-diagnosis",
          "display": "Encounter Diagnosis"
        }
      ]
    }
  ],
  "code": {
    "coding": [
      {
        "system": "http://hl7.org/fhir/sid/icd-10",
        "code": "J18.9",
        "display": "Pneumonia, unspecified organism"
      }
    ],
    "text": "Pneumonia"
  },
  "subject": {
    "reference": "Patient/patient-001"
  },
  "encounter": {
    "reference": "Encounter/encounter-001"
  },
  "onsetDateTime": "2024-01-10T00:00:00+07:00",
  "recordedDate": "2024-01-15T10:00:00+07:00"
}
```

### 8. Allergy → FHIR AllergyIntolerance

```json
{
  "resourceType": "AllergyIntolerance",
  "id": "allergy-001",
  "clinicalStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/allergyintolerance-clinical",
        "code": "active",
        "display": "Active"
      }
    ]
  },
  "verificationStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/allergyintolerance-verification",
        "code": "confirmed",
        "display": "Confirmed"
      }
    ]
  },
  "type": "allergy",
  "category": ["medication"],
  "criticality": "high",
  "code": {
    "coding": [
      {
        "system": "http://www.whocc.no/atc",
        "code": "J01CA",
        "display": "Penicillins with extended spectrum"
      }
    ],
    "text": "Penisilin"
  },
  "patient": {
    "reference": "Patient/patient-001"
  },
  "recordedDate": "2024-01-15T10:00:00+07:00",
  "reaction": [
    {
      "manifestation": [
        {
          "coding": [
            {
              "system": "http://snomed.info/sct",
              "code": "271807003",
              "display": "Rash"
            }
          ],
          "text": "Ruam kulit"
        }
      ],
      "severity": "moderate"
    }
  ]
}
```

### 9. Claim → FHIR Claim

```json
{
  "resourceType": "Claim",
  "id": "claim-001",
  "identifier": [
    {
      "system": "urn:bpjs:sep",
      "value": "0301R0010124K000001"
    }
  ],
  "status": "active",
  "type": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/claim-type",
        "code": "institutional",
        "display": "Institutional"
      }
    ]
  },
  "use": "claim",
  "patient": {
    "reference": "Patient/patient-001"
  },
  "created": "2024-01-15T16:00:00+07:00",
  "provider": {
    "reference": "Organization/rs-tni-au"
  },
  "priority": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/processpriority",
        "code": "normal",
        "display": "Normal"
      }
    ]
  },
  "insurance": [
    {
      "sequence": 1,
      "focal": true,
      "coverage": {
        "reference": "Coverage/bpjs-001"
      }
    }
  ],
  "item": [
    {
      "sequence": 1,
      "productOrService": {
        "coding": [
          {
            "system": "urn:inacbg:grouper",
            "code": "E-4-10-I",
            "display": "Pneumonia"
          }
        ]
      },
      "unitPrice": {
        "value": 2500000,
        "currency": "IDR"
      },
      "quantity": {
        "value": 1
      }
    }
  ],
  "total": {
    "value": 2500000,
    "currency": "IDR"
  }
}
```

## Code Systems & Value Sets

### LOINC Codes (Laboratory)
- `718-7`: Hemoglobin
- `6690-2`: Leukocytes
- `777-3`: Platelets
- `2345-7`: Glucose
- `2160-0`: Creatinine
- `1742-6`: ALT
- `1920-8`: AST

### ICD-10 Codes (Diagnosis)
- `J18.9`: Pneumonia, unspecified
- `I10`: Essential hypertension
- `E11.9`: Type 2 diabetes mellitus
- `A09`: Diarrhea and gastroenteritis

### ICD-9-CM Codes (Procedures)
- `99.04`: Transfusion of packed cells
- `96.04`: Insertion of endotracheal tube
- `37.22`: Left heart cardiac catheterization

### ATC Codes (Medications)
- `J01CA04`: Amoxicillin
- `A02BC01`: Omeprazole
- `C09AA02`: Enalapril
- `A10BA02`: Metformin

## Search Parameters

### Patient
- `identifier`: Medical record number, NIK, BPJS number
- `name`: Patient name
- `birthdate`: Date of birth
- `gender`: male/female

### Encounter
- `patient`: Patient reference
- `date`: Encounter date
- `status`: Encounter status
- `type`: Encounter type

### Observation
- `patient`: Patient reference
- `encounter`: Encounter reference
- `category`: vital-signs, laboratory, etc.
- `code`: LOINC code
- `date`: Observation date

### DiagnosticReport
- `patient`: Patient reference
- `encounter`: Encounter reference
- `category`: LAB, RAD
- `status`: Status of report

## Best Practices

1. **Use Standard Code Systems**
   - LOINC for observations/labs
   - SNOMED CT for clinical terms
   - ICD-10 for diagnoses
   - ICD-9-CM for procedures
   - ATC for medications

2. **Include Both Code and Text**
   - Always include human-readable text
   - Use local coding when standard not available

3. **Reference Integrity**
   - Always use valid references
   - Include reference display text

4. **Versioning**
   - Use meta.versionId for resource versioning
   - Track last updated with meta.lastUpdated

5. **Bundles for Batch**
   - Use transaction bundles for atomic operations
   - Use batch bundles for independent operations
