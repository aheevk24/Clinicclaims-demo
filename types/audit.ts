export interface PrimaryCode {
  code: string
  description: string
  billed_status: 'BILLED' | 'NOT_BILLED' | 'UNKNOWN'
  recommendation: 'CORRECT' | 'UNDERCODED' | 'OVERCODED' | 'UNBUNDLING'
  suggested_code: string | null
  estimated_delta: string
  confidence: 'HIGH' | 'MEDIUM' | 'LOW'
  justification: string
  verify_flag: boolean
}

export interface MissedPremium {
  premium_type: string
  applicable: boolean
  billed: boolean
  estimated_value: string
  supporting_evidence: string
  confidence: 'HIGH' | 'MEDIUM' | 'LOW'
}

export interface DocumentationGap {
  gap: string
  opportunity: string
  action: string
}

export interface RiskFlag {
  flag: string
  severity: 'LOW' | 'MEDIUM' | 'HIGH'
}

export interface TotalDelta {
  low_estimate: string
  high_estimate: string
  note: string
}

export interface AuditResult {
  procedure_summary: string
  primary_codes: PrimaryCode[]
  missed_premiums: MissedPremium[]
  documentation_gaps: DocumentationGap[]
  risk_flags: RiskFlag[]
  total_estimated_delta: TotalDelta
  audit_confidence_score: number
  recommended_next_steps: string[]
}

export interface DemoCase {
  id: string
  specialty: string
  specialtyColor: string
  title: string
  estimatedMissed: string
  noteText: string
}
