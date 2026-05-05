'use client'

import { useEffect, useMemo, useState } from 'react'
import type { AuditResult } from '@/types/audit'
import { formatAuditConfidenceScore } from '@/lib/formatAudit'
import { getFinancialSummary } from '@/lib/pdfGenerator'

interface AuditReportProps {
  audit: AuditResult
}

function parseMoney(value: number) {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0,
  }).format(value)
}

function Badge({ children, tone }: { children: React.ReactNode; tone: 'green' | 'red' | 'amber' | 'gray' }) {
  const tones = {
    green: 'bg-emerald-100 text-emerald-900',
    red: 'bg-red-100 text-red-900',
    amber: 'bg-amber-100 text-amber-950',
    gray: 'bg-gray-100 text-gray-700',
  }

  return <span className={`rounded px-2 py-1 font-mono text-[11px] uppercase ${tones[tone]}`}>{children}</span>
}

function CountUp({ value }: { value: number }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const duration = 900
    const started = performance.now()
    let frame = 0

    function tick(now: number) {
      const progress = Math.min(1, (now - started) / duration)
      setCurrent(Math.round(value * progress))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])

  return <>{parseMoney(current)}</>
}

export function AuditReport({ audit }: AuditReportProps) {
  const [openGap, setOpenGap] = useState(0)
  const summary = useMemo(() => getFinancialSummary(audit), [audit])

  return (
    <main>
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 py-8 sm:grid-cols-4 sm:px-8">
          {[
            ['Estimated Missed Revenue', summary.missed, 'text-gold'],
            ['Conservative Recovery', summary.conservativeRecovery, 'text-emerald-700'],
            ['Our Fee (15%)', summary.fee, 'text-gray-600'],
            ['Your Net', summary.net, 'text-gold'],
          ].map(([label, value, color]) => (
            <div key={String(label)} className="border-l-2 border-gold bg-white px-5 py-4 shadow-sm">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-500">{label}</div>
              <div className={`mt-2 font-fraunces text-4xl ${color}`}>
                <CountUp value={Number(value)} />
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
          <p className="text-sm italic mt-3" style={{ color: '#6b7180' }}>
            All findings are estimates based on synthetic demo data. Final billing decisions require review by a certified OHIP
            billing specialist.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <section className="mb-10 rounded-lg border border-navy/10 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold">Procedure Summary</p>
              <h2 className="mt-2 font-fraunces text-3xl text-navy">
                Audit Confidence {formatAuditConfidenceScore(audit.audit_confidence_score)}
              </h2>
            </div>
            <Badge tone="gray">Specialist review required</Badge>
          </div>
          <p className="mt-4 max-w-4xl leading-7 text-gray-700">{audit.procedure_summary}</p>
        </section>

        <section className="mb-10">
          <h2 className="font-fraunces text-3xl text-navy">Primary Code Analysis</h2>
          <div className="mt-4 overflow-hidden rounded-lg border border-navy/10 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] border-collapse text-left text-sm">
                <thead className="bg-navy text-white">
                  <tr>
                    {['Code', 'Description', 'Status', 'Billed', 'Suggested', 'Delta', 'Confidence'].map((head) => (
                      <th key={head} className="px-4 py-3 font-mono text-xs uppercase tracking-[0.12em]">
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {audit.primary_codes.map((code) => (
                    <tr key={`${code.code}-${code.description}`} className="border-b border-navy/10 last:border-0">
                      <td className="px-4 py-4 font-mono text-navy">{code.code}</td>
                      <td className="px-4 py-4 text-gray-700">{code.description}</td>
                      <td className="px-4 py-4">
                        <Badge
                          tone={
                            code.recommendation === 'CORRECT'
                              ? 'green'
                              : code.recommendation === 'UNDERCODED'
                                ? 'red'
                                : 'amber'
                          }
                        >
                          {code.recommendation === 'UNBUNDLING' ? 'Unbundling Opp' : code.recommendation}
                        </Badge>
                      </td>
                      <td className="px-4 py-4">{code.billed_status}</td>
                      <td className="px-4 py-4 text-gray-700">{code.suggested_code || '-'}</td>
                      <td className="px-4 py-4 font-bold text-gold">{code.estimated_delta}</td>
                      <td className="px-4 py-4">
                        <Badge tone={code.confidence === 'HIGH' ? 'green' : code.confidence === 'MEDIUM' ? 'amber' : 'gray'}>
                          {code.confidence}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="font-fraunces text-3xl text-navy">Missed Premiums</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {audit.missed_premiums.map((premium) => (
              <article key={premium.premium_type} className="rounded-lg border border-navy/10 bg-white p-5 shadow-sm">
                <h3 className="font-fraunces text-2xl text-navy">{premium.premium_type}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge tone={premium.applicable ? 'green' : 'gray'}>Applicable: {premium.applicable ? 'Yes' : 'No'}</Badge>
                  <Badge tone={premium.billed ? 'green' : 'red'}>Billed: {premium.billed ? 'Yes' : 'No'}</Badge>
                </div>
                <div className="mt-5 font-fraunces text-3xl text-gold">{premium.estimated_value}</div>
                <p className="mt-3 text-sm leading-6 text-gray-700">{premium.supporting_evidence}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="font-fraunces text-3xl text-navy">Documentation Coaching</h2>
          <div className="mt-4 space-y-3">
            {audit.documentation_gaps.map((gap, index) => (
              <div key={gap.gap} className="rounded-lg border border-navy/10 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => setOpenGap(openGap === index ? -1 : index)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                >
                  <span className="font-medium text-navy">{gap.gap}</span>
                  <span className="font-mono text-gold">{openGap === index ? '-' : '+'}</span>
                </button>
                {openGap === index ? (
                  <div className="border-t border-navy/10 px-5 py-4 text-sm leading-6 text-gray-700">
                    <p>
                      <strong>Revenue opportunity:</strong> {gap.opportunity}
                    </p>
                    <p className="mt-2">
                      <strong>Suggested surgeon language:</strong> {gap.action}
                    </p>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10 rounded-lg border border-navy/10 bg-white p-6 shadow-sm">
          <h2 className="font-fraunces text-3xl text-navy">Recommended Next Steps</h2>
          <ol className="mt-5 space-y-3">
            {audit.recommended_next_steps.map((step, index) => (
              <li key={step} className="flex gap-3 text-gray-700">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-gold font-mono text-sm font-bold text-navy">
                  {index + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  )
}
