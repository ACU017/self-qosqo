import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

function sanitizeInput(str: string | undefined | null): string {
  if (!str) return '';
  return str
    .replace(/<[^>]*>?/gm, '')
    .trim();
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const turnstileToken = body.turnstileToken;

    if (!turnstileToken) {
      return NextResponse.json({ error: 'Missing captcha token' }, { status: 400 });
    }

    const verifyUrl = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
    const verificationResponse = await fetch(verifyUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `secret=${process.env.TURNSTILE_SECRET_KEY}&response=${turnstileToken}`,
    });

    const verificationData = await verificationResponse.json();

    if (!verificationData.success) {
      return NextResponse.json({ error: 'Captcha verification failed' }, { status: 400 });
    }
    const name = sanitizeInput(body.name);
    const email = sanitizeInput(body.email).toLowerCase();
    const phone = sanitizeInput(body.phone);
    const company = sanitizeInput(body.company);
    const message = sanitizeInput(body.message);
    const totalScore = body.totalScore !== undefined ? body.totalScore.toString() : "N/A";

    // 1. credentials
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_PORT === '465',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // 2. odoo
    const mailOptions = {
      from: `"QOSQO IT Web" <${process.env.SMTP_USER}>`,
      to: "info@qosqo.odoo.com",
      replyTo: email,
      subject: `New Lead: ${name} | ${company || 'Inquiry'}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2 style="color: #7C4DFF;">New Lead from Website</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Company:</strong> ${company || 'N/A'}</p>
          <p><strong>Health Check Score:</strong> ${totalScore}</p>
          <hr />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
      `,
    };

    // 3. send the email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true });

  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
    console.error('SMTP Error:', err);
    return NextResponse.json(
      { error: 'Error sending to Odoo alias', details: errorMessage },
      { status: 500 }
    );
  }
}