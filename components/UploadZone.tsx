'use client'

import { useRef, useState } from 'react'

interface UploadZoneProps {
  noteText: string
  onNoteTextChange: (value: string) => void
  onSpecialtyChange: (value: string) => void
}

export function UploadZone({ noteText, onNoteTextChange, onSpecialtyChange }: UploadZoneProps) {
  const [pasteMode, setPasteMode] = useState(false)
  const [fileName, setFileName] = useState('')
  const [message, setMessage] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  function readFile(file: File) {
    setFileName(file.name)
    onSpecialtyChange('Uploaded Note')

    if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
      setMessage('PDF selected. For this demo, paste extracted note text below before analyzing.')
      setPasteMode(true)
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      onNoteTextChange(String(reader.result || ''))
      setMessage('Text note loaded and ready for demo analysis.')
    }
    reader.onerror = () => setMessage('Unable to read this file. Paste the note text instead.')
    reader.readAsText(file)
  }

  return (
    <div className="rounded-lg border border-navy/10 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-fraunces text-3xl text-navy">Upload Your Own Note</h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">
            Text files only for demo. Production system accepts all clinical document formats.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPasteMode((value) => !value)}
          className="rounded border border-navy/20 px-3 py-2 text-sm font-medium text-navy hover:bg-cream"
        >
          Paste text
        </button>
      </div>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault()
          const file = event.dataTransfer.files[0]
          if (file) readFile(file)
        }}
        className="mt-6 flex min-h-48 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-navy/25 bg-matte px-5 text-center transition hover:border-gold hover:bg-cream"
      >
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-gold">.txt / .pdf</span>
        <span className="mt-3 font-fraunces text-2xl text-navy">Drop operative note here</span>
        <span className="mt-2 text-sm text-gray-600">or click to choose a file</span>
        {fileName ? <span className="mt-4 text-sm font-medium text-navy">{fileName}</span> : null}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".txt,.pdf,text/plain,application/pdf"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0]
          if (file) readFile(file)
        }}
      />

      {message ? <p className="mt-3 text-sm text-gray-600">{message}</p> : null}

      {pasteMode ? (
        <label className="mt-5 block">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gray-500">
            Paste note text directly
          </span>
          <textarea
            value={noteText}
            onChange={(event) => {
              onSpecialtyChange('Uploaded Note')
              onNoteTextChange(event.target.value)
            }}
            className="mt-2 h-44 w-full resize-none rounded border border-navy/20 bg-white p-4 font-mono text-sm leading-6 text-navy outline-none focus:border-gold"
            placeholder="Paste a de-identified operative note..."
          />
        </label>
      ) : null}
    </div>
  )
}
