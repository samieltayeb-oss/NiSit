'use server'

import { z } from 'zod'

const contactSchema = z.object({
  supportFor: z.string(),
  supportTypes: z.array(z.string()),
  funding: z.string(),
  name: z.string().min(2),
  phone: z.string().optional(),
  email: z.string().email(),
  contactMethod: z.string(),
  message: z.string().optional(),
  honeypot: z.string().optional(), // Honeypot field
})

export async function submitContact(data: any) {
  try {
    const parsed = contactSchema.parse(data)

    if (parsed.honeypot) {
      // Bot detected, silently succeed
      return { success: true }
    }

    const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env

    if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
      console.warn('Missing Resend environment variables. Falling back to development mode.')
      console.log('Form submission:', parsed)
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      return { success: true }
    }

    const htmlContent = `
      <h1>New Contact Inquiry</h1>
      <p><strong>Name:</strong> ${parsed.name}</p>
      <p><strong>Email:</strong> ${parsed.email}</p>
      <p><strong>Phone:</strong> ${parsed.phone || 'Not provided'}</p>
      <p><strong>Support For:</strong> ${parsed.supportFor}</p>
      <p><strong>Support Types:</strong> ${parsed.supportTypes.join(', ')}</p>
      <p><strong>Funding:</strong> ${parsed.funding}</p>
      <p><strong>Preferred Contact Method:</strong> ${parsed.contactMethod}</p>
      <p><strong>Message:</strong></p>
      <p>${parsed.message || 'No additional message.'}</p>
    `

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL,
        subject: `New Inquiry from ${parsed.name}`,
        html: htmlContent,
        reply_to: parsed.email,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error('Resend error:', errorData)
      return { success: false, error: 'Failed to send email.' }
    }

    return { success: true }
  } catch (error) {
    console.error('Submission error:', error)
    return { success: false, error: 'Invalid form data or server error.' }
  }
}
