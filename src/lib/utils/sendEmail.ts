import nodemailer from "nodemailer";
import { getSingleContentful } from "../contentful/getContentful";
import { ContactData } from "../contentful/types/ContactData";
import { formatPhoneNumber } from "./utils";

export interface EmailParams {
  name: string;
  email: string;
  phone: string;
  zip?: string;
  message: string;
  to?: string; // Dynamic recipient
  pageUrl?: string;
}

export async function sendEmail(data: EmailParams) {
  console.log("sendEmail called with data:", data);

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  // Who to email? ----------------------------------------------
  const contactData = await getSingleContentful<ContactData>("contactUs");
  console.log(
    "Contentful contact data email:",
    contactData?.primaryContactEmail
  );

  const ownerEmail = contactData?.primaryContactEmail?.toLowerCase();
  const fallbackEmail = process.env.CONTACT_EMAIL ?? undefined;
  console.log("Owner email:", ownerEmail, "Fallback email:", fallbackEmail);

  const to = data.to?.toLowerCase() || ownerEmail || fallbackEmail;
  console.log("TO email:", to);

  // CC owner only if TO is not owner
  const cc = ownerEmail && to !== ownerEmail ? ownerEmail : undefined;
  console.log("CC set to:", cc);

  // BCC fallback only if it's not already TO or CC
  let bcc: string | undefined;
  if (fallbackEmail && fallbackEmail !== to && fallbackEmail !== cc) {
    bcc = fallbackEmail;
  }
  console.log("BCC set to:", bcc);

  // --------------------------------------------------------------

  const emailText = `
New contact form submission:

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
ZIP: ${data.zip || "N/A"}

${data.message}
`;

  const cleanPhone = formatPhoneNumber(data.phone, "link");
  const displayPhone = formatPhoneNumber(data.phone, "display");

  const emailHtml = `
  <p>New contact form submission:</p>
  <ul>
    <li><strong>Name:</strong> ${data.name}</li>
    <li><strong>Email:</strong> ${data.email}</li>
    <li><strong>Phone:</strong> <a href="tel:${cleanPhone}">${displayPhone}</a></li>
    ${data.zip ? `<li><strong>ZIP:</strong> ${data.zip}</li>` : ""}
  </ul>
  <p>${data.message}</p>
  ${
    data.pageUrl
      ? `<p style="margin-top:16px;">
           <strong>Message sent from this page:</strong><br/>
           <a href="${data.pageUrl}" target="_blank" rel="noopener noreferrer" 
              style="color:#95cbf4; text-decoration:underline;">
             ${data.pageUrl.replace(/^https?:\/\//, "")}
           </a>
         </p>`
      : ""
  }
`;

  console.log("Email text content:", emailText);
  console.log("Email HTML content:", emailHtml);

  try {
    const info = await transporter.sendMail({
      from: `"Avery Website Contact Form" <${process.env.SMTP_USER}>`,
      to,
      cc,
      bcc,
      replyTo: data.email,
      subject: `New Submission from ${data.name}`,
      text: emailText,
      html: emailHtml,
    });

    console.log("Message sent successfully:", info.messageId);
  } catch (error) {
    console.error("Error sending email:", error);
    throw error; // rethrow so API can handle it
  }
}
