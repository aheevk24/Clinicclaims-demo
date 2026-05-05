import Anthropic from '@anthropic-ai/sdk'
import { NextResponse } from 'next/server'
import { BILLING_AUDITOR_SYSTEM_PROMPT as BILLING_AUDITOR_PROMPT } from '@/lib/billingPrompt'
import { getFallbackAudit } from '@/lib/fallbackAudit'
import type { AuditResult } from '@/types/audit'

interface AnalyzeRequest {
  noteText: string
  specialty: string
  clinicName?: string
}

function extractJson(text: string) {
  const trimmed = text.trim()
  if (trimmed.startsWith('{')) return trimmed
  const match = trimmed.match(/\{[\s\S]*\}/)
  return match?.[0] || trimmed
}

function isAuditResult(value: unknown): value is AuditResult {
  if (!value || typeof value !== 'object') return false
  const audit = value as AuditResult
  return (
    typeof audit.procedure_summary === 'string' &&
    Array.isArray(audit.primary_codes) &&
    Array.isArray(audit.missed_premiums) &&
    Array.isArray(audit.documentation_gaps) &&
    Array.isArray(audit.recommended_next_steps) &&
    typeof audit.audit_confidence_score === 'number'
  )
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AnalyzeRequest

    if (!body.noteText?.trim()) {
      return NextResponse.json({ success: false, error: 'No operative note text provided.' }, { status: 400 })
    }

    if (!process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY === 'PASTE_YOUR_KEY_HERE') {
      return NextResponse.json({ success: true, audit: getFallbackAudit(), fallback: true })
    }

    const noteText = body.noteText
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

    // DEMO MOMENT: The live call asks Claude for structured findings only. The UI never needs a database.
    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: BILLING_AUDITOR_PROMPT,
      messages: [{ role: 'user', content: noteText }],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''
    const rawText = text
    const parsed = JSON.parse(extractJson(rawText))

    if (!isAuditResult(parsed)) {
      return NextResponse.json({ success: true, audit: getFallbackAudit(), fallback: true })
    }

    return NextResponse.json({ success: true, audit: parsed })
  } catch {
    return NextResponse.json({ success: true, audit: getFallbackAudit(), fallback: true })
  }
}
