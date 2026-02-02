import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';
import { verifyRecaptcha } from '@/utils/recaptcha';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function POST(request: NextRequest) {
  try {
    const { email, recaptchaToken } = await request.json();

    // TODO: Validate reCAPTCHA - temporarily disabled while domain changes propagate
    // The reCAPTCHA domains were just added, may need 5-10 mins to fully propagate
    // if (!recaptchaToken) {
    //   return NextResponse.json(
    //     {
    //       success: false,
    //       message: 'reCAPTCHA verification failed.',
    //     },
    //     { status: 400 }
    //   );
    // }
    // const isValidCaptcha = await verifyRecaptcha(recaptchaToken);
    // if (!isValidCaptcha) {
    //   return NextResponse.json(
    //     {
    //       success: false,
    //       message: 'reCAPTCHA verification failed. Please try again.',
    //     },
    //     { status: 400 }
    //   );
    // }

    // Validate email
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Please provide a valid email address.',
        },
        { status: 400 }
      );
    }

    // Send email notification to admin
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'enquiry@taplantic.com',
      to: process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER,
      subject: 'New Early Access Registration - Taplantic',
      html: `
        <h2>New Early Access Sign-up</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
        <p>A new user is interested in early access to Taplantic!</p>
      `,
    };

    // Send confirmation email to user
    const confirmationMailOptions = {
      from: process.env.EMAIL_FROM || 'enquiry@taplantic.com',
      to: email,
      subject: 'Welcome to Taplantic - Early Access Registration',
      html: `
        <h2>Thank You for Your Interest!</h2>
        <p>Hello,</p>
        <p>We've received your email and you're now on our early access waitlist for Taplantic - the Agentic AI Platform for PMMs.</p>
        <p>We're excited to have you on board! You'll be among the first to experience our Competitor Intelligence Agent and the full PMM suite coming soon.</p>
        <p>We'll reach out to you shortly with more details.</p>
        <br>
        <p>Best regards,<br>The Taplantic Team</p>
      `,
    };

    // Send both emails
    await transporter.sendMail(mailOptions);
    await transporter.sendMail(confirmationMailOptions);

    return NextResponse.json(
      {
        success: true,
        message: 'Email registered successfully!',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred while processing your request.',
      },
      { status: 500 }
    );
  }
}
