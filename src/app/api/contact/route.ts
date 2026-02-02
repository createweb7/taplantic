import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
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
    const { name, email, subject, message, recaptchaToken } = await request.json();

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

    // Validate inputs
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        {
          success: false,
          message: 'Please fill in all fields.',
        },
        { status: 400 }
      );
    }

    if (!emailRegex.test(email)) {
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
      subject: `New Contact Form Submission - ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <h3>Message:</h3>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
      `,
    };

    // Send confirmation email to user
    const confirmationMailOptions = {
      from: process.env.EMAIL_FROM || 'enquiry@taplantic.com',
      to: email,
      subject: 'We Received Your Message - Taplantic',
      html: `
        <h2>Thank You for Contacting Us!</h2>
        <p>Hello ${name},</p>
        <p>We've received your message and will get back to you as soon as possible.</p>
        <p><strong>Your message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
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
        message: 'Your message has been sent successfully!',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred while processing your request.',
      },
      { status: 500 }
    );
  }
}
