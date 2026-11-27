import {
  ApplicationRecord,
  DocumentId,
  EligibilityAnswers,
  Scheme,
} from '../types/jansahay';

export const SCHEMES: Scheme[] = [
  {
    id: 'pm_kisan',
    category: 'farming',
    benefitAmount: '₹6,000 / yr',
    requiredDocs: ['aadhaar', 'bank_passbook', 'land_record'],
  },
  {
    id: 'ayushman_bharat',
    category: 'health',
    benefitAmount: '₹5,00,000 / yr',
    requiredDocs: ['aadhaar', 'ration_card', 'income_cert'],
  },
  {
    id: 'ignoaps_pension',
    category: 'pension',
    benefitAmount: '₹1,200 / mo',
    requiredDocs: ['aadhaar', 'age_proof', 'bank_passbook', 'income_cert'],
  },
  {
    id: 'ujjwala_yojana',
    category: 'housing',
    benefitAmount: '₹1,600 + Cylinder',
    requiredDocs: ['aadhaar', 'ration_card', 'bank_passbook'],
  },
  {
    id: 'pm_awas',
    category: 'housing',
    benefitAmount: '₹1,20,000 Grant',
    requiredDocs: ['aadhaar', 'income_cert', 'bank_passbook', 'land_record'],
  },
];

export interface MatchedSchemeResult {
  scheme: Scheme;
  matchScore: number;
  reasonKeys: string[];
}

/**
 * Deterministic eligibility evaluator that matches user answers to schemes
 * and returns transparent localized reason keys explaining why each scheme applies.
 */
export function evaluateEligibility(answers: EligibilityAnswers): MatchedSchemeResult[] {
  const hasAnyAnswer =
    Boolean(answers.ageGroup) ||
    Boolean(answers.occupation) ||
    Boolean(answers.incomeBand) ||
    Boolean(answers.region);

  if (!hasAnyAnswer) {
    return SCHEMES.map((scheme) => ({
      scheme,
      matchScore: 1,
      reasonKeys: [
        scheme.id === 'pm_kisan'
          ? 'reason_farmer'
          : scheme.id === 'ignoaps_pension'
            ? 'reason_age_60'
            : scheme.id === 'pm_awas'
              ? 'reason_rural_housing'
              : scheme.id === 'ujjwala_yojana'
                ? 'reason_homemaker'
                : 'reason_general_health',
      ],
    }));
  }

  const results: MatchedSchemeResult[] = [];

  const isLowIncome = answers.incomeBand === 'under_1l' || answers.incomeBand === '1l_2_5l';
  const isVeryLowIncome = answers.incomeBand === 'under_1l';
  const isSenior = answers.ageGroup === '60_plus';
  const isRuralOrHill = answers.region === 'rural' || answers.region === 'tribal_hill';

  for (const scheme of SCHEMES) {
    const reasons: string[] = [];
    let score = 0;

    if (scheme.id === 'pm_kisan') {
      if (answers.occupation === 'farmer') {
        score += 3;
        reasons.push('reason_farmer');
      }
      if (isRuralOrHill) {
        score += 1;
        reasons.push('reason_rural');
      }
      if (answers.incomeBand !== 'above_5l') {
        score += 1;
        reasons.push('reason_income_eligible');
      }
      if (answers.occupation === 'farmer' || (isRuralOrHill && isLowIncome)) {
        results.push({ scheme, matchScore: score, reasonKeys: reasons });
      }
    } else if (scheme.id === 'ayushman_bharat') {
      if (isLowIncome) {
        score += 3;
        reasons.push('reason_low_income');
      }
      if (isSenior) {
        score += 2;
        reasons.push('reason_senior_health');
      }
      if (answers.occupation === 'worker' || answers.occupation === 'farmer') {
        score += 1;
        reasons.push('reason_worker');
      }
      if (isLowIncome || isSenior || answers.incomeBand === '2_5l_5l') {
        results.push({ scheme, matchScore: score, reasonKeys: reasons.length ? reasons : ['reason_general_health'] });
      }
    } else if (scheme.id === 'ignoaps_pension') {
      if (isSenior) {
        score += 4;
        reasons.push('reason_age_60');
      }
      if (isLowIncome) {
        score += 2;
        reasons.push('reason_low_income');
      }
      if (answers.occupation === 'retired') {
        score += 2;
        reasons.push('reason_retired');
      }
      if (isSenior || answers.occupation === 'retired') {
        results.push({ scheme, matchScore: score, reasonKeys: reasons });
      }
    } else if (scheme.id === 'ujjwala_yojana') {
      if (answers.occupation === 'homemaker' || isLowIncome) {
        score += 2;
        reasons.push(answers.occupation === 'homemaker' ? 'reason_homemaker' : 'reason_low_income');
      }
      if (isRuralOrHill) {
        score += 1;
        reasons.push('reason_rural');
      }
      if (isLowIncome || answers.occupation === 'homemaker') {
        results.push({ scheme, matchScore: score, reasonKeys: reasons });
      }
    } else if (scheme.id === 'pm_awas') {
      if (isVeryLowIncome || isLowIncome) {
        score += 2;
        reasons.push('reason_low_income');
      }
      if (isRuralOrHill) {
        score += 2;
        reasons.push('reason_rural_housing');
      }
      if (isLowIncome && answers.incomeBand !== 'above_5l') {
        results.push({ scheme, matchScore: score, reasonKeys: reasons });
      }
    }
  }

  // Always ensure at least Ayushman Bharat & Ujjwala appear if user chose high income so screen is never empty
  if (results.length === 0) {
    results.push({
      scheme: SCHEMES[1],
      matchScore: 1,
      reasonKeys: ['reason_general_health'],
    });
  }

  return results.sort((a, b) => b.matchScore - a.matchScore);
}

export function createInitialSeededApplications(): ApplicationRecord[] {
  return [
    {
      referenceId: 'JS-2026-31904',
      schemeId: 'ignoaps_pension',
      submittedAt: '18 Nov 2026',
      overallStatus: 'action_required',
      flaggedDocId: 'bank_passbook',
      documents: {
        aadhaar: {
          docId: 'aadhaar',
          status: 'uploaded',
          fileName: 'aadhaar_front_back.jpg',
          fileSize: '420 KB',
          uploadedAt: '18 Nov 2026',
          isSample: true,
        },
        age_proof: {
          docId: 'age_proof',
          status: 'uploaded',
          fileName: 'birth_voter_id.jpg',
          fileSize: '380 KB',
          uploadedAt: '18 Nov 2026',
          isSample: true,
        },
        bank_passbook: {
          docId: 'bank_passbook',
          status: 'action_required',
          fileName: 'passbook_blurry.jpg',
          fileSize: '215 KB',
          uploadedAt: '18 Nov 2026',
          isSample: true,
        },
        income_cert: {
          docId: 'income_cert',
          status: 'uploaded',
          fileName: 'income_tehsil.pdf',
          fileSize: '510 KB',
          uploadedAt: '18 Nov 2026',
          isSample: true,
        },
        land_record: { docId: 'land_record', status: 'pending' },
        ration_card: { docId: 'ration_card', status: 'pending' },
      },
      milestones: [
        { stageKey: 'submitted', state: 'completed', dateLabel: '18 Nov 2026' },
        { stageKey: 'doc_check', state: 'attention', dateLabel: '22 Nov 2026' },
        { stageKey: 'officer_review', state: 'upcoming' },
        { stageKey: 'disbursal', state: 'upcoming' },
      ],
    },
    {
      referenceId: 'JS-2026-48219',
      schemeId: 'ayushman_bharat',
      submittedAt: '10 Nov 2026',
      overallStatus: 'in_review',
      documents: {
        aadhaar: {
          docId: 'aadhaar',
          status: 'uploaded',
          fileName: 'aadhaar_verified.jpg',
          fileSize: '445 KB',
          uploadedAt: '10 Nov 2026',
          isSample: true,
        },
        ration_card: {
          docId: 'ration_card',
          status: 'uploaded',
          fileName: 'ration_family_card.jpg',
          fileSize: '520 KB',
          uploadedAt: '10 Nov 2026',
          isSample: true,
        },
        income_cert: {
          docId: 'income_cert',
          status: 'uploaded',
          fileName: 'income_certificate.pdf',
          fileSize: '390 KB',
          uploadedAt: '10 Nov 2026',
          isSample: true,
        },
        bank_passbook: { docId: 'bank_passbook', status: 'pending' },
        land_record: { docId: 'land_record', status: 'pending' },
        age_proof: { docId: 'age_proof', status: 'pending' },
      },
      milestones: [
        { stageKey: 'submitted', state: 'completed', dateLabel: '10 Nov 2026' },
        { stageKey: 'doc_check', state: 'completed', dateLabel: '13 Nov 2026' },
        { stageKey: 'officer_review', state: 'active', dateLabel: '20 Nov 2026' },
        { stageKey: 'disbursal', state: 'upcoming' },
      ],
    },
  ];
}

export function createEmptyDocumentMap(requiredDocs: DocumentId[]) {
  const map: Record<string, { docId: DocumentId; status: 'pending' }> = {};
  for (const id of requiredDocs) {
    map[id] = { docId: id, status: 'pending' };
  }
  return map;
}
