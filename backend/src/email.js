const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

async function sendOrderConfirmation(toEmail, subject, htmlBody) {
  const fromName = process.env.FROM_NAME || 'Store';
  const fromEmail = process.env.FROM_EMAIL || process.env.SMTP_USER;

  const info = await transporter.sendMail({
    from: `${fromName} <${fromEmail}>`,
    to: toEmail,
    subject,
    html: htmlBody
  });
  return info;
}

async function sendOtpEmail(toEmail, code) {
  const fromName = process.env.FROM_NAME || 'Store';
  const fromEmail = process.env.FROM_EMAIL || process.env.SMTP_USER;
  const subject = `Your verification code`;
  const html = `<p>Hello,</p>
    <p>Your verification code is:</p>
    <p>${code}</p>
    <p>This code will expire in 10 minutes. If you did not request this, please ignore this email.</p>
    <p>Thank you,<br>The Foodzy Team</p>`;

  const info = await transporter.sendMail({
    from: `${fromName} <${fromEmail}>`,
    to: toEmail,
    subject,
    html
  });
  return info;
}

module.exports = { sendOrderConfirmation };

// add new export
module.exports.sendOtpEmail = sendOtpEmail;
