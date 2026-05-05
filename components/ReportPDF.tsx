'use client'

import type { AuditResult } from '@/types/audit'
import { useState } from 'react'

interface ReportPDFProps {
  audit: AuditResult
  specialty: string
  clinicName: string
}

export function ReportPDF({ audit, specialty, clinicName }: ReportPDFProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [downloadedFile, setDownloadedFile] = useState('')

  async function handleDownload() {
    if (isGenerating) return

    try {
      setIsGenerating(true)
      const { generateAuditPdf } = await import('@/lib/pdfGenerator')
      const filename = generateAuditPdf(audit, specialty, clinicName)
      setDownloadedFile(filename)
      window.setTimeout(() => setDownloadedFile(''), 3500)
    } catch (error) {
      console.error('Failed to generate Clinic Claims PDF report:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={handleDownload}
        disabled={isGenerating}
        className="rounded bg-gold px-4 py-2 text-sm font-bold text-navy shadow-sm transition hover:bg-gold-lt disabled:cursor-wait disabled:opacity-70"
      >
        {isGenerating ? 'Generating PDF...' : 'Download PDF Report'}
      </button>
      {downloadedFile ? <span className="font-mono text-[11px] text-gold-lt">Downloaded {downloadedFile}</span> : null}
    </div>
  )
}
