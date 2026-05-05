'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { NavBar } from '@/components/NavBar'
import { UploadZone } from '@/components/UploadZone'
import { syntheticNotes } from '@/lib/syntheticNotes'

export default function HomePage() {
  const router = useRouter()
  const [noteText, setNoteText] = useState('')
  const [specialty, setSpecialty] = useState('Uploaded Note')

  function startAnalysis(input: { noteText: string; specialty: string; title?: string; caseId?: string }) {
    // DEMO MOMENT: This is the handoff from the sales conversation into the audit workflow.
    // Say: "We can run one of our synthetic surgical cases or use your de-identified sample text."
    sessionStorage.setItem(
      'clinicClaimsDemoInput',
      JSON.stringify({
        noteText: input.noteText,
        specialty: input.specialty,
        caseTitle: input.title || 'Uploaded Operative Note',
        clinicName: input.specialty === 'Uploaded Note' ? 'Sample Clinic - Uploaded Note' : `Sample Clinic - ${input.specialty}`,
        caseId: input.caseId,
      }),
    )
    sessionStorage.removeItem('clinicClaimsAudit')
    router.push('/analyzing')
  }

  return (
    <div className="min-h-screen bg-matte">
      <NavBar />
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <span className="rounded border border-gold/50 px-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-gold-lt">
            Demo Environment
          </span>
          <h1 className="mt-7 max-w-3xl font-fraunces text-5xl font-medium leading-tight sm:text-7xl">
            See Your Clinic&apos;s Missing Revenue
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
            Upload an operative note or select a sample case to see exactly how our audit works.
          </p>
          <p className="mt-5 max-w-2xl text-sm text-white/60">
            This demo uses synthetic data only. No real patient information is processed.
          </p>
        </div>
      </section>

      <main className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_1fr]">
        <section className="rounded-lg border border-navy/10 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold">Try a Sample Case</p>
            <h2 className="mt-2 font-fraunces text-3xl text-navy">Synthetic OHIP audit examples</h2>
          </div>
          <div className="grid gap-4">
            {syntheticNotes.map((demoCase) => (
              <article key={demoCase.id} className="rounded-lg border border-navy/10 bg-matte p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className={`rounded px-2 py-1 font-mono text-[11px] uppercase ${demoCase.specialtyColor}`}>
                      {demoCase.specialty}
                    </span>
                    <h3 className="mt-3 font-fraunces text-2xl text-navy">{demoCase.title}</h3>
                    <p className="mt-1 font-mono text-sm text-gold">{demoCase.estimatedMissed}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      startAnalysis({
                        noteText: demoCase.noteText,
                        specialty: demoCase.specialty,
                        title: demoCase.title,
                        caseId: demoCase.id,
                      })
                    }
                    className="whitespace-nowrap rounded bg-navy px-4 py-2 text-sm font-bold text-white transition hover:bg-navy-mid"
                  >
                    Run This Case →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <UploadZone noteText={noteText} onNoteTextChange={setNoteText} onSpecialtyChange={setSpecialty} />
          <button
            type="button"
            disabled={!noteText.trim()}
            onClick={() => startAnalysis({ noteText, specialty })}
            className="mt-5 w-full rounded bg-gold px-5 py-4 text-sm font-bold uppercase tracking-[0.12em] text-navy transition enabled:hover:bg-gold-lt disabled:cursor-not-allowed disabled:opacity-45"
          >
            Analyze Note →
          </button>
        </section>
      </main>
    </div>
  )
}
