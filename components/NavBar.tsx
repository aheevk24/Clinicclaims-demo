import Link from 'next/link'

export function NavBar() {
  return (
    <header className="border-b border-white/10 bg-navy text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="font-fraunces text-2xl font-medium tracking-normal">
          Clinic Claims
        </Link>
        <div className="flex items-center gap-4">
          <span className="rounded border border-gold/50 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-gold-lt">
            Demo Environment
          </span>
          <a
            className="hidden sm:inline"
            href="https://cliniclaims.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: 'Courier Prime, monospace',
              fontSize: '11px',
              letterSpacing: '2px',
              color: '#c9a84c',
              textDecoration: 'none',
            }}
          >
            cliniclaims.com
          </a>
        </div>
      </div>
    </header>
  )
}
