'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AuditReport } from '@/components/AuditReport'
import { ReportPDF } from '@/components/ReportPDF'
import type { AuditResult } from '@/types/audit'

interface DemoInput {
  specialty: string
  clinicName: string
  caseTitle: string
}

export default function ResultsPage() {
  const router = useRouter()
  const [audit, setAudit] = useState<AuditResult | null>(null)
  const [input, setInput] = useState<DemoInput | null>(null)

  useEffect(() => {
    const audit = sessionStorage.getItem('clinicClaimsAudit')
    if (!audit) router.push('/')
  }, [])

  useEffect(() => {
    const rawAudit = sessionStorage.getItem('clinicClaimsAudit')
    const rawInput = sessionStorage.getItem('clinicClaimsDemoInput')

    if (!rawAudit || !rawInput) {
      router.replace('/')
      return
    }

    setAudit(JSON.parse(rawAudit))
    setInput(JSON.parse(rawInput))
  }, [router])

  function resetDemo() {
    sessionStorage.removeItem('clinicClaimsAudit')
    sessionStorage.removeItem('clinicClaimsDemoInput')
    router.push('/')
  }

  if (!audit || !input) {
    return <main className="min-h-screen bg-matte" />
  }

  return (
    <div className="min-h-screen bg-matte">
      <header className="bg-navy text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-gold-lt">Demo Environment</div>
            <h1 className="mt-2 font-fraunces text-3xl">Clinic Claims - Audit Report</h1>
            <p className="mt-1 text-sm text-white/70">
              {input.clinicName} · {input.caseTitle} · {new Date().toLocaleDateString()}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ReportPDF audit={audit} specialty={input.specialty} clinicName={input.clinicName} />
            <button
              type="button"
              onClick={() => router.push('/')}
              className="rounded border border-white/30 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Run Another Case
            </button>
            <button
              type="button"
              onClick={resetDemo}
              className="rounded border border-gold/40 px-4 py-2 text-sm font-bold text-gold-lt transition hover:bg-white/10"
            >
              Reset Demo
            </button>
          </div>
        </div>
      </header>

      {/* DEMO MOMENT: This is the money screen. Pause here and let the owner read the missed revenue before opening details. */}
      <AuditReport audit={audit} />

      <section className="bg-navy px-5 py-12 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-lt">This was a demo using synthetic data.</p>
            <h2 className="mt-3 font-fraunces text-4xl">Book a free audit to see your clinic&apos;s real numbers.</h2>
          </div>
          <a
            href="https://clinicclaims.ca/#cta"
            className="inline-flex rounded bg-gold px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-navy transition hover:bg-gold-lt"
          >
            Book Free Audit →
          </a>
        </div>
      </section>
    </div>
  )
}
