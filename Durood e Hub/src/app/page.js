'use client'

import { useState } from 'react'
import CounterDisplay from '../components/CounterDisplay'
import ActionButton from '../components/ActionButton'
import useCounter from '../hooks/useCounter'
import { saveSessionCount } from '../db/dexieDb'

export default function HomePage() {
  const { count, increment } = useCounter(0)
  const [saving, setSaving] = useState(false)
  const [statusMessage, setStatusMessage] = useState('Ready')

  const handleSave = async () => {
    if (count <= 0) {
      setStatusMessage('Increment the counter before saving.')
      return
    }

    setSaving(true)
    setStatusMessage('Saving...')

    try {
      const record = await saveSessionCount(count)
      setStatusMessage(`Saved ${record.count} at ${new Date(record.timestamp).toLocaleTimeString()}`)
    } catch (error) {
      console.error(error)
      setStatusMessage('Unable to save. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#0d1015] text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10 sm:px-8 lg:px-12">
        <header className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-amber-300/80">Durood-e-Hub</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Premium Offline Durood Counter</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            A clean, mobile-first PWA experience with instant local increment and IndexedDB save support for offline prayer tracking.
          </p>
        </header>

        <div className="grid gap-10 xl:grid-cols-[1.2fr_480px]">
          <div className="space-y-8">
            <CounterDisplay count={count} />

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.22)]">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-900/80 p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Session Count</p>
                  <p className="mt-4 text-4xl font-semibold text-white">{count}</p>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Status</p>
                  <p className="mt-4 min-h-[2.25rem] text-lg font-medium text-amber-300">{saving ? 'Saving…' : statusMessage}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Session'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ActionButton onTap={increment} />
          </div>
        </div>
      </div>
    </main>
  )
}
