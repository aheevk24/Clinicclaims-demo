import type { AuditResult } from '@/types/audit'

export const diagnosticImagingAudit: AuditResult = {
  procedure_summary:
    'Complete abdominal and pelvic ultrasound with Doppler interrogation of hepatic vasculature and limited right lower quadrant assessment for appendiceal evaluation',
  primary_codes: [
    {
      code: 'X132A',
      description: 'Diagnostic ultrasound assessment with additional documented Doppler and focused appendix evaluation',
      billed_status: 'BILLED',
      recommendation: 'UNDERCODED',
      suggested_code: 'X132A + X148A + X139A',
      estimated_delta: '+$85-105',
      confidence: 'HIGH',
      justification:
        'The report documents a complete abdominal and pelvic ultrasound plus Doppler interrogation of hepatic vasculature and a limited right lower quadrant/appendix assessment.',
      verify_flag: true,
    },
  ],
  missed_premiums: [
    {
      premium_type: 'Doppler Ultrasound Hepatic Vasculature',
      applicable: true,
      billed: false,
      estimated_value: '$45-55',
      supporting_evidence: 'Doppler interrogation of hepatic vasculature is documented in the diagnostic imaging report.',
      confidence: 'HIGH',
    },
    {
      premium_type: 'Limited Ultrasound Right Lower Quadrant/Appendix',
      applicable: true,
      billed: false,
      estimated_value: '$40-50',
      supporting_evidence: 'Limited right lower quadrant assessment was performed for appendiceal evaluation.',
      confidence: 'HIGH',
    },
  ],
  documentation_gaps: [
    {
      gap: 'Doppler component should be explicitly captured in billing review.',
      opportunity: 'Supports review for hepatic vasculature Doppler billing.',
      action: 'Keep Doppler interrogation documented as a distinct component when performed and clinically indicated.',
    },
    {
      gap: 'Focused appendix assessment should be separated from the complete abdominal and pelvic exam.',
      opportunity: 'Supports review for limited right lower quadrant/appendix ultrasound billing.',
      action: 'Document the limited right lower quadrant/appendix assessment with indication and findings.',
    },
  ],
  risk_flags: [
    {
      flag: 'Diagnostic imaging code combinations require specialist validation before submission.',
      severity: 'LOW',
    },
  ],
  total_estimated_delta: {
    low_estimate: '$105',
    high_estimate: '$105',
    note: 'Conservative demo estimate. Net recovery shown assumes 15% Clinic Claims fee.',
  },
  audit_confidence_score: 82,
  recommended_next_steps: [
    'Validate X132A, X148A, and X139A eligibility against the current OHIP Schedule of Benefits.',
    'Confirm whether Doppler hepatic vasculature and limited appendix components were billed on this encounter.',
    'Run a retrospective sample of abdominal and pelvic ultrasound studies with Doppler or appendix documentation.',
  ],
}

export function getDiagnosticImagingAudit(): AuditResult {
  return diagnosticImagingAudit
}
