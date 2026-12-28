const nodemailer = require("nodemailer");
async function notify(lead) {
  const { SMTP_URL, NOTIFY_TO, MAIL_FROM } = process.env;
  if (!SMTP_URL || !NOTIFY_TO) return;
  // Plain text only, and no visitor input in headers.
  await nodemailer.createTransport(SMTP_URL).sendMail({
    from: MAIL_FROM || NOTIFY_TO, to: NOTIFY_TO, subject: `New ${lead.type} enquiry`,
    text: ["name", "email", "phone", "company", "service", "budget", "timeline", "message"].map((k) => `${k}: ${lead[k]}`).join("\n"),
  });
}
module.exports = { notify };
