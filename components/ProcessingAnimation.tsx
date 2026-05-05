'use client'

interface ProcessingAnimationProps {
  activeStep: number
  isWaitingForApi: boolean
}

const steps = [
  'De-identifying patient information...',
  'Cross-referencing Ontario Schedule of Benefits (April 2026)...',
  'Scanning for complexity premiums...',
  'Checking surgical assistant eligibility...',
  'Analyzing anaesthesia time units...',
  'Generating audit report...',
]

export function ProcessingAnimation({ activeStep, isWaitingForApi }: ProcessingAnimationProps) {
  const percent = Math.min(100, Math.round(((activeStep + 1) / steps.length) * 100))

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="mb-10 text-center">
        <span className="rounded border border-gold/50 px-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-gold-lt">
          Demo Environment
        </span>
        <h1 className="mt-8 font-fraunces text-4xl text-white sm:text-6xl">Analyzing Note</h1>
        <p className="mt-4 font-mono text-sm uppercase tracking-[0.18em] text-gold-lt">
          Analyzing against 6,347 active OHIP billing codes
        </p>
      </div>

      <div className="rounded-lg border border-white/10 bg-white/5 p-5 shadow-2xl">
        {steps.map((step, index) => {
          const complete = index < activeStep
          const current = index === activeStep

          return (
            <div
              key={step}
              className={`flex items-center justify-between border-b border-white/10 py-4 last:border-0 ${
                current ? 'animate-pulse text-white' : complete ? 'text-white/90' : 'text-white/40'
              }`}
            >
              <span className="text-sm sm:text-base">{step}</span>
              <span className="ml-4 min-w-28 text-right font-mono text-xs uppercase tracking-[0.14em]">
                {complete ? (
                  <span className="text-gold-lt">✓ Complete</span>
                ) : current ? (
                  <span className="text-gold-lt">{isWaitingForApi && index === 5 ? 'Finalizing' : 'Processing'}</span>
                ) : (
                  <span>Queued</span>
                )}
              </span>
            </div>
          )
        })}
      </div>

      <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-gold transition-all duration-700" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
