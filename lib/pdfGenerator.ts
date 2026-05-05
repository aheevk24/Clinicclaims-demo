import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { formatAuditConfidenceScore } from '@/lib/formatAudit'
import type { AuditResult } from '@/types/audit'

function money(value: string) {
  return value.replace(/[^\d]/g, '') || '0'
}

export function getFinancialSummary(audit: AuditResult) {
  const missed = Number(money(audit.total_estimated_delta.high_estimate || audit.total_estimated_delta.low_estimate))
  const conservativeRecovery = Math.round(missed * 0.85)
  const fee = Math.round(missed * 0.15)
  const net = conservativeRecovery - fee

  return { missed, conservativeRecovery, fee, net }
}

export function generateAuditPdf(audit: AuditResult, specialty: string, clinicName: string) {
  const doc = new jsPDF()
  const generated = new Date()
  const { missed, conservativeRecovery, fee, net } = getFinancialSummary(audit)

  doc.setFillColor(26, 39, 68)
  doc.rect(0, 0, 210, 34, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFont('times', 'bold')
  doc.setFontSize(23)
  doc.text('Clinic Claims', 14, 16)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.text('OHIP Billing Audit Report', 14, 25)
  doc.setTextColor(201, 168, 76)
  doc.text('DEMO ENVIRONMENT', 158, 16)

  doc.setTextColor(26, 39, 68)
  doc.setFontSize(10)
  doc.text(`Clinic: ${clinicName}`, 14, 48)
  doc.text(`Specialty: ${specialty}`, 14, 55)
  doc.text(`Date generated: ${generated.toLocaleDateString()}`, 14, 62)
  doc.text(`Audit confidence score: ${formatAuditConfidenceScore(audit.audit_confidence_score)}`, 14, 69)

  doc.setFillColor(245, 242, 236)
  doc.roundedRect(14, 82, 182, 44, 3, 3, 'F')
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(26, 39, 68)
  doc.text('Estimated Missed Revenue', 22, 96)
  doc.text('Conservative Recovery', 70, 96)
  doc.text('Our Fee (15%)', 122, 96)
  doc.text('Your Net', 162, 96)
  doc.setTextColor(201, 168, 76)
  doc.setFontSize(18)
  doc.text(`$${missed}`, 22, 111)
  doc.text(`$${conservativeRecovery}`, 70, 111)
  doc.text(`$${fee}`, 122, 111)
  doc.text(`$${net}`, 162, 111)

  doc.setFontSize(13)
  doc.setTextColor(26, 39, 68)
  doc.text('Procedure Summary', 14, 146)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.text(doc.splitTextToSize(audit.procedure_summary, 180), 14, 155)

  doc.addPage()
  addPageHeader(doc, 'Primary Code Analysis')
  autoTable(doc, {
    startY: 34,
    head: [['Code', 'Description', 'Status', 'Suggested', 'Delta', 'Confidence']],
    body: audit.primary_codes.map((code) => [
      code.code,
      code.description,
      code.recommendation,
      code.suggested_code || '-',
      code.estimated_delta,
      code.confidence,
    ]),
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [26, 39, 68], textColor: [255, 255, 255] },
  })

  const premiumStart = ((doc as any).lastAutoTable?.finalY || 90) + 14
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(14)
  doc.setTextColor(26, 39, 68)
  doc.text('Missed Premiums', 14, premiumStart)
  autoTable(doc, {
    startY: premiumStart + 8,
    head: [['Premium', 'Applicable', 'Billed', 'Value', 'Evidence']],
    body: audit.missed_premiums.map((premium) => [
      premium.premium_type,
      premium.applicable ? 'Yes' : 'No',
      premium.billed ? 'Yes' : 'No',
      premium.estimated_value,
      premium.supporting_evidence,
    ]),
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [26, 39, 68], textColor: [255, 255, 255] },
  })

  doc.addPage()
  addPageHeader(doc, 'Documentation Coaching')
  let y = 38
  audit.documentation_gaps.forEach((gap, index) => {
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.text(`${index + 1}. ${gap.gap}`, 14, y)
    y += 7
    doc.setFont('helvetica', 'normal')
    doc.text(doc.splitTextToSize(`Opportunity: ${gap.opportunity}`, 180), 14, y)
    y += 12
    doc.text(doc.splitTextToSize(`Suggested language: ${gap.action}`, 180), 14, y)
    y += 18
  })

  doc.setFont('helvetica', 'bold')
  doc.text('Recommended Next Steps', 14, y + 4)
  y += 12
  doc.setFont('helvetica', 'normal')
  audit.recommended_next_steps.forEach((step, index) => {
    doc.text(doc.splitTextToSize(`${index + 1}. ${step}`, 180), 14, y)
    y += 12
  })

  doc.setFontSize(8)
  doc.setTextColor(107, 113, 128)
  doc.text(
    doc.splitTextToSize(
      'This report was generated using synthetic demo data for demonstration purposes only. All billing recommendations must be validated by a certified OHIP billing specialist. ComplianceFlow Health Inc. / Clinic Claims - clinicclaims.ca',
      180,
    ),
    14,
    278,
  )

  const safeSpecialty = specialty.replace(/[^a-z0-9]+/gi, '_')
  const safeDate = generated.toISOString().slice(0, 10)
  const filename = `ClinicClaims_Audit_${safeSpecialty}_${safeDate}.pdf`
  downloadPdf(doc, filename)
  return filename
}

function addPageHeader(doc: jsPDF, title: string) {
  doc.setFillColor(26, 39, 68)
  doc.rect(0, 0, 210, 22, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.text(title, 14, 14)
  doc.setTextColor(201, 168, 76)
  doc.setFontSize(9)
  doc.text('Clinic Claims Demo', 162, 14)
}

function downloadPdf(doc: jsPDF, filename: string) {
  const blob = doc.output('blob')
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = filename
  link.style.display = 'none'

  document.body.appendChild(link)
  link.click()
  link.remove()

  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
