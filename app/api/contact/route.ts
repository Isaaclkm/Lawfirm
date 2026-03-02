import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, company, practiceArea, description, urgency } = body

    if (!name || !email || !practiceArea || !description) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const urgencyLabels: Record<string, string> = {
      standard: 'Standard — within a week',
      soon: 'Soon — within 2–3 days',
      urgent: 'Urgent — within 24 hours',
      emergency: '🚨 EMERGENCY — Today',
    }

    const practiceLabels: Record<string, string> = {
      corporate: 'Corporate Litigation',
      criminal: 'Criminal Defense',
      'real-estate': 'Real Estate Law',
      employment: 'Employment Law',
      ma: 'Mergers & Acquisitions',
      ip: 'Intellectual Property',
      other: 'Other / Not Sure',
    }

    // Email to YOU (the law firm)
    await resend.emails.send({
      from: 'Website Intake <onboarding@resend.dev>',
      to: process.env.YOUR_EMAIL!,
      subject: `[${urgencyLabels[urgency]}] New Inquiry — ${name}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #1A1A1A; padding: 32px; text-align: center;">
            <h1 style="color: #D4AF37; font-size: 24px; margin: 0; letter-spacing: 2px;">NEW CLIENT INQUIRY</h1>
            <p style="color: #F5F1E8; margin: 8px 0 0; font-size: 13px; letter-spacing: 1px; text-transform: uppercase;">${urgencyLabels[urgency]}</p>
          </div>
          <div style="background: #F5F1E8; padding: 40px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 12px 0; border-bottom: 1px solid #ddd; width: 40%; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #4A5D4F;">Name</td><td style="padding: 12px 0; border-bottom: 1px solid #ddd;"><strong>${name}</strong></td></tr>
              <tr><td style="padding: 12px 0; border-bottom: 1px solid #ddd; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #4A5D4F;">Email</td><td style="padding: 12px 0; border-bottom: 1px solid #ddd;"><a href="mailto:${email}" style="color: #B85C38;">${email}</a></td></tr>
              <tr><td style="padding: 12px 0; border-bottom: 1px solid #ddd; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #4A5D4F;">Phone</td><td style="padding: 12px 0; border-bottom: 1px solid #ddd;">${phone || '—'}</td></tr>
              <tr><td style="padding: 12px 0; border-bottom: 1px solid #ddd; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #4A5D4F;">Company</td><td style="padding: 12px 0; border-bottom: 1px solid #ddd;">${company || '—'}</td></tr>
              <tr><td style="padding: 12px 0; border-bottom: 1px solid #ddd; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #4A5D4F;">Practice Area</td><td style="padding: 12px 0; border-bottom: 1px solid #ddd;">${practiceLabels[practiceArea]}</td></tr>
              <tr><td style="padding: 12px 0; border-bottom: 1px solid #ddd; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #4A5D4F;">Urgency</td><td style="padding: 12px 0; border-bottom: 1px solid #ddd;">${urgencyLabels[urgency]}</td></tr>
            </table>
            <div style="margin-top: 32px;">
              <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #4A5D4F; margin-bottom: 12px;">Matter Description</p>
              <div style="background: white; border-left: 3px solid #D4AF37; padding: 20px; font-size: 15px; line-height: 1.7;">${description.replace(/\n/g, '<br/>')}</div>
            </div>
            <div style="margin-top: 32px; text-align: center;">
              <a href="mailto:${email}?subject=Re: Your Inquiry" style="background: #1A1A1A; color: #D4AF37; padding: 14px 32px; text-decoration: none; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; display: inline-block;">Reply to ${name}</a>
            </div>
          </div>
          <div style="background: #1A1A1A; padding: 20px; text-align: center;">
            <p style="color: rgba(245,241,232,0.4); font-size: 11px; margin: 0;">Submitted via website contact form</p>
          </div>
        </div>
      `,
    })

    // Confirmation email to the CLIENT
    await resend.emails.send({
      from: 'Hargrove & Calloway LLP <onboarding@resend.dev>',
      to: email,
      subject: 'We received your inquiry — Hargrove & Calloway LLP',
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #1A1A1A; padding: 40px; text-align: center;">
            <h1 style="color: #D4AF37; font-size: 22px; margin: 0; letter-spacing: 3px;">HARGROVE & CALLOWAY</h1>
            <p style="color: rgba(245,241,232,0.6); font-size: 11px; letter-spacing: 2px; text-transform: uppercase; margin: 8px 0 0;">Attorneys at Law — Est. 1987</p>
          </div>
          <div style="background: #F5F1E8; padding: 48px 40px;">
            <p style="font-size: 18px; margin-top: 0;">Dear ${name},</p>
            <p style="font-size: 15px; line-height: 1.8; color: rgba(26,26,26,0.75);">Thank you for reaching out to Hargrove & Calloway LLP. We have received your inquiry and our intake team will be in touch shortly.</p>
            <div style="border-left: 3px solid #D4AF37; padding: 16px 24px; margin: 32px 0; background: white;">
              <p style="margin: 0; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; color: #4A5D4F;">Expected Response Time</p>
              <p style="margin: 8px 0 0; font-size: 16px; font-weight: bold;">${urgencyLabels[urgency]}</p>
            </div>
            <p style="font-size: 15px; line-height: 1.8; color: rgba(26,26,26,0.75);">For immediate assistance, please call us directly:</p>
            <p style="font-size: 18px; font-weight: bold;">+1 (212) 555-8800</p>
            <p style="font-size: 15px; margin-top: 32px;">Respectfully,<br/><strong>The Intake Team</strong><br/><span style="color: #4A5D4F;">Hargrove & Calloway LLP</span></p>
          </div>
          <div style="background: #1A1A1A; padding: 24px 40px; text-align: center;">
            <p style="color: rgba(245,241,232,0.3); font-size: 11px; margin: 0;">This confirms receipt of your inquiry only. It does not constitute legal advice or create an attorney-client relationship.</p>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Email error:', error)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}