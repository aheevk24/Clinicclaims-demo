import type { AuditResult } from '@/types/audit'

export const fallbackAudit: AuditResult = {
  procedure_summary:
    'Right phacoemulsification with posterior chamber intraocular lens implantation complicated by posterior capsular tear, requiring anterior vitrectomy and sulcus IOL placement. Assistant and extended operative time were documented.',
  primary_codes: [
    {
      code: 'E140-type add-on',
      description: 'Anterior vitrectomy performed during cataract complication management',
      billed_status: 'UNKNOWN',
      recommendation: 'UNBUNDLING',
      suggested_code: 'Verify anterior vitrectomy add-on code',
      estimated_delta: '$180',
      confidence: 'HIGH',
      justification:
        'The operative note explicitly documents anterior vitrectomy after posterior capsular tear. This is a distinct documented service from routine phacoemulsification.',
      verify_flag: true,
    },
    {
      code: 'Complex cataract premium',
      description: 'Complexity premium for sulcus IOL placement after capsular tear',
      billed_status: 'UNKNOWN',
      recommendation: 'UNDERCODED',
      suggested_code: 'Verify complex cataract modifier',
      estimated_delta: '$130',
      confidence: 'MEDIUM',
      justification:
        'Sulcus placement and extended complication management support review for a complexity modifier, subject to OHIP specialist validation.',
      verify_flag: true,
    },
    {
      code: 'Assistant fee',
      description: 'Surgical assistant documented for complication management',
      billed_status: 'UNKNOWN',
      recommendation: 'UNDERCODED',
      suggested_code: 'Assistant service claim where eligible',
      estimated_delta: '$80',
      confidence: 'MEDIUM',
      justification:
        'An assistant physician is documented in the header and complication management extended the case to 45 minutes.',
      verify_flag: true,
    },
  ],
  missed_premiums: [
    {
      premium_type: 'Anterior vitrectomy secondary procedure',
      applicable: true,
      billed: false,
      estimated_value: '$180',
      supporting_evidence: '“An anterior vitrectomy was performed to manage the complication.”',
      confidence: 'HIGH',
    },
    {
      premium_type: 'Complex cataract modifier',
      applicable: true,
      billed: false,
      estimated_value: '$130',
      supporting_evidence: 'Posterior capsular tear, sulcus IOL placement, and 45-minute procedure time.',
      confidence: 'MEDIUM',
    },
    {
      premium_type: 'Surgical assistant fee',
      applicable: true,
      billed: false,
      estimated_value: '$80',
      supporting_evidence: 'Assistant physician listed on the operative report.',
      confidence: 'MEDIUM',
    },
  ],
  documentation_gaps: [
    {
      gap: 'Complexity language is clinically present but not billing-explicit.',
      opportunity: 'Supports review for complex cataract premium.',
      action:
        'If appropriate, document “complex cataract extraction requiring anterior vitrectomy and sulcus IOL placement due to posterior capsular rupture.”',
    },
    {
      gap: 'Assistant role is listed but not described in the body of the note.',
      opportunity: 'Strengthens eligibility review for assistant billing.',
      action:
        'Document the assistant’s intraoperative role during complication management and vitrectomy support.',
    },
  ],
  risk_flags: [
    {
      flag: 'Code references require certified OHIP billing validation before submission.',
      severity: 'LOW',
    },
  ],
  total_estimated_delta: {
    low_estimate: '$330',
    high_estimate: '$390',
    note: 'Conservative demo estimate. Net recovery shown assumes 15% Clinic Claims fee.',
  },
  audit_confidence_score: 87,
  recommended_next_steps: [
    'Validate cataract complication and anterior vitrectomy code eligibility against the April 2026 Schedule of Benefits.',
    'Confirm whether assistant services were billed for this encounter.',
    'Coach surgeons to document complication-driven complexity and assistant role in the operative body.',
    'Run a retrospective sample of cataract cases with documented complications.',
  ],
}

export function getFallbackAudit(): AuditResult {
  return fallbackAudit
}
