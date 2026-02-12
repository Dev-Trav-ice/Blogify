import "dotenv/config";
import nodemailer from "nodemailer";
import { AppError } from "./appError";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USERNAME,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false, // <- allow self-signed certs
  },
});

export const sendOtpEmail = async (email: string, otp: string) => {
  try {
    await transporter.sendMail({
      from: `"Blogify" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Your Otp code`,
      html: `
      <div style="font-family: Arial, sans-serif">
        <h2>Your OTP Code</h2>
        <p>Use the code below to verify your account:</p>
        <h1 style="letter-spacing: 3px;">${otp}</h1>
        <p>This code expires in 10 minutes.</p>
      </div>
    `,
    });
  } catch (error) {
    throw new AppError("error sending email", 400);
    return;
  }
};
