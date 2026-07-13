'use client'

import { useState } from 'react'

import { submitContactForm } from './actions'

export function ContactForm() {
  const [status, setStatus] = useState<string>('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const result = await submitContactForm(formData)
    setStatus(result.message)
    if (result.success) {
      event.currentTarget.reset()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          name="name"
          required
          className="rounded-xl border border-slate-200 bg-white px-4 py-3"
          placeholder="Your name"
        />
        <input
          name="email"
          required
          type="email"
          className="rounded-xl border border-slate-200 bg-white px-4 py-3"
          placeholder="Your email"
        />
      </div>
      <input
        name="companyName"
        className="mt-4 w-full rounded-xl border border-slate-200 bg-white px-4 py-3"
        placeholder="Company name"
      />
      <textarea
        name="message"
        required
        className="mt-4 min-h-32 w-full rounded-xl border border-slate-200 bg-white px-4 py-3"
        placeholder="Your message"
      />
      <button className="mt-4 rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
        Send Message
      </button>
      {status ? <p className="mt-3 text-sm text-slate-600">{status}</p> : null}
    </form>
  )
}
