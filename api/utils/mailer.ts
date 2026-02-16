import nodemailer from "nodemailer";
import { Attachment } from "nodemailer/lib/mailer";

const EMAIL = process.env.NODEMAIL_EMAIL;
const FROM = `"Need4cars" <${EMAIL}>`;

export const sendEmail = async function (
  _to: [string],
  _subject: string,
  _html: string,
  _text?: string,
  _attachments?: [Attachment],
) {
  try {
    const transporter = await nodemailer.createTransport({
      host: process.env.SMTP_HOST!,
      port: parseInt(process.env.SMTP_PORT!),
      secure: parseInt(process.env.SMTP_PORT!) === 465,
      auth: {
        user: process.env.SMTP_USER!,
        pass: process.env.SMTP_PASS!,
      },
      from: EMAIL,
    });

    await transporter.verify();

    const info = await transporter.sendMail({
      from: FROM,
      to: _to.join(","),
      subject: _subject,
      text: _text,
      html: _html,
      attachments: _attachments,
    });

    console.log("Message sent:", info.messageId);
  } catch (error: any) {
    console.error("Errore durante l'invio dell'email:");
    console.error(error);

    if (error.response) {
      console.error("Risposta del server SMTP:", error.response);
    }
    if (error.responseCode) {
      console.error("Codice di risposta SMTP:", error.responseCode);
    }
    throw error;
  }
};
