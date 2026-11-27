export type Language = 'hi' | 'ta' | 'bn' | 'mr' | 'en';

export type ScreenId = 'home' | 'eligibility' | 'documents' | 'status';

export type SchemeCategory = 'all' | 'farming' | 'health' | 'pension' | 'housing';

export type AgeGroup = '18_39' | '40_59' | '60_plus';
export type Occupation = 'farmer' | 'worker' | 'homemaker' | 'retired';
export type IncomeBand = 'under_1l' | '1l_2_5l' | '2_5l_5l' | 'above_5l';
export type RegionType = 'rural' | 'urban' | 'tribal_hill';

export interface EligibilityAnswers {
  ageGroup?: AgeGroup;
  occupation?: Occupation;
  incomeBand?: IncomeBand;
  region?: RegionType;
}

export type DocumentId =
  | 'aadhaar'
  | 'bank_passbook'
  | 'income_cert'
  | 'land_record'
  | 'ration_card'
  | 'age_proof';

export interface Scheme {
  id: string;
  category: Exclude<SchemeCategory, 'all'>;
  benefitAmount: string;
  requiredDocs: DocumentId[];
}

export interface UploadedDocument {
  docId: DocumentId;
  status: 'pending' | 'uploaded' | 'action_required';
  fileName?: string;
  fileSize?: string;
  previewUrl?: string;
  uploadedAt?: string;
  isSample?: boolean;
}

export type ApplicationOverallStatus = 'in_review' | 'action_required' | 'submitted' | 'approved';

export interface TimelineMilestone {
  stageKey: 'submitted' | 'doc_check' | 'officer_review' | 'disbursal';
  state: 'completed' | 'active' | 'attention' | 'upcoming';
  dateLabel?: string;
}

export interface ApplicationRecord {
  referenceId: string;
  schemeId: string;
  submittedAt: string;
  overallStatus: ApplicationOverallStatus;
  flaggedDocId?: DocumentId;
  documents: Record<DocumentId, UploadedDocument>;
  milestones: TimelineMilestone[];
}
