'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ProcessingAnimation } from '@/components/ProcessingAnimation'
import { getDiagnosticImagingAudit } from '@/lib/diagnosticImagingAudit'
import { getFallbackAudit } from '@/lib/fallbackAudit'

const PROCESSING_DURATION_MS = 4000

export default function AnalyzingPage() {
  const router = useRouter()
  const [activeStep, setActiveStep] = useState(0)
  const [isWaitingForApi, setIsWaitingForApi] = useState(false)
  const completedRef = useRef(false)

  useEffect(() => {
    const rawInput = sessionStorage.getItem('clinicClaimsDemoInput')
    if (!rawInput) {
      router.replace('/')
      return
    }

    const input = JSON.parse(rawInput)
    const started = Date.now()

    async function analyze() {
      if (input.caseId === 'diagnostic-imaging-ultrasound') {
        return getDiagnosticImagingAudit()
      }

      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            noteText: input.noteText,
            specialty: input.specialty,
            clinicName: input.clinicName,
          }),
        })
        const payload = await response.json()
        if (!payload.success || !payload.audit) throw new Error('Malformed audit response')
        return payload.audit
      } catch {
        return getFallbackAudit()
      }
    }

    // DEMO MOMENT: The animation is intentionally paced so the room sees a real audit sequence,
    // while the Anthropic call runs in parallel and stores the result without a database.
    const auditPromise = analyze()
    const stepTimer = window.setInterval(() => {
      setActiveStep((step) => Math.min(5, step + 1))
    }, 800)

    async function finishWhenReady() {
      const audit = await auditPromise
      const remaining = Math.max(0, PROCESSING_DURATION_MS - (Date.now() - started))
      window.setTimeout(() => {
        completedRef.current = true
        window.clearInterval(stepTimer)
        setActiveStep(5)
        sessionStorage.setItem('clinicClaimsAudit', JSON.stringify(audit))
        router.push('/results')
      }, remaining)
    }

    setTimeout(() => setIsWaitingForApi(!completedRef.current), PROCESSING_DURATION_MS)
    finishWhenReady()

    return () => window.clearInterval(stepTimer)
  }, [router])

  return (
    <main className="flex min-h-screen items-center justify-center bg-navy px-5 py-12">
      <ProcessingAnimation activeStep={activeStep} isWaitingForApi={isWaitingForApi} />
    </main>
  )
}
