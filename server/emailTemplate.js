/* Simple, clean HTML email template for portfolio contact form notifications */

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

export function buildContactEmailHtml(entry) {
  const safeName = escapeHtml(entry.name)
  const safeEmail = escapeHtml(entry.email)
  const safeSubject = escapeHtml(entry.subject)
  const safeMessage = escapeHtml(entry.message).replace(/\r?\n/g, '<br />')
  const replyHref = escapeHtml(
    `mailto:${entry.email}?subject=${encodeURIComponent(`Re: ${entry.subject}`)}`,
  )

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Portfolio enquiry</title>
  </head>
  <body style="margin:0;padding:0;background-color:#ffffff;">
    <div style="max-width:560px;margin:0 auto;padding:32px 24px;font-family:'Manrope','Segoe UI',Arial,sans-serif;color:#0b0b0b;">
      <div style="font-family:'Bricolage Grotesque','Archivo','Arial Black',Arial,sans-serif;font-size:18px;font-weight:800;letter-spacing:0.02em;text-transform:uppercase;">
        KAREEM ULLAH <span style="color:#e10600;">*</span>
      </div>
      <div style="width:40px;height:2px;background-color:#e10600;margin:16px 0 26px;"></div>

      <div style="font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#8a847d;margin-bottom:8px;">
        New message from your contact form
      </div>
      <h1 style="margin:0 0 24px;font-family:'Bricolage Grotesque','Archivo','Arial Black',Arial,sans-serif;font-size:24px;line-height:1.3;font-weight:800;letter-spacing:-0.02em;color:#0b0b0b;">
        ${safeSubject}
      </h1>

      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #e7e2dc;border-bottom:1px solid #e7e2dc;">
        <tr>
          <td style="padding:14px 12px 14px 0;font-size:13px;color:#8a847d;width:76px;">Name</td>
          <td style="padding:14px 0;font-size:14px;font-weight:700;color:#0b0b0b;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding:14px 12px 14px 0;font-size:13px;color:#8a847d;width:76px;border-top:1px solid #f0ece7;">Email</td>
          <td style="padding:14px 0;font-size:14px;font-weight:700;color:#0b0b0b;border-top:1px solid #f0ece7;">
            <a href="mailto:${safeEmail}" style="color:#e10600;text-decoration:none;">${safeEmail}</a>
          </td>
        </tr>
      </table>

      <div style="margin-top:24px;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#8a847d;">
        Message
      </div>
      <p style="margin:10px 0 28px;font-size:15px;line-height:1.75;color:#2b2926;">
        ${safeMessage}
      </p>

      <a href="${replyHref}" style="display:inline-block;padding:12px 22px;border-radius:6px;background-color:#e10600;color:#ffffff;font-size:13px;font-weight:700;text-decoration:none;">
        Reply to ${safeName}
      </a>

      <p style="margin:30px 0 0;padding-top:16px;border-top:1px solid #e7e2dc;font-size:12px;line-height:1.6;color:#8a847d;">
        Sent from the contact form on your portfolio. Just hit reply to answer ${safeName} directly.
      </p>
    </div>
  </body>
</html>`
}
