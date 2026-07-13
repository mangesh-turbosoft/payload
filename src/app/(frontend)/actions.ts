'use server'

import { getPayload } from 'payload'

import config from '@/payload.config'

export async function submitContactForm(formData: FormData) {
  const payload = await getPayload({ config })
  const data = {
    name: String(formData.get('name') || '').trim(),
    email: String(formData.get('email') || '').trim(),
    companyName: String(formData.get('companyName') || '').trim(),
    message: String(formData.get('message') || '').trim(),
  }

  if (!data.name || !data.email || !data.message) {
    return { success: false, message: 'Please fill in the required fields.' }
  }

  await payload.create({
    collection: 'contact-submissions',
    data,
  })

  return { success: true, message: 'Thanks! Your message has been received.' }
}
