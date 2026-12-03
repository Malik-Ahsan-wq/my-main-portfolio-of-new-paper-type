export type ContactTemplateData = {
  name: string;
  email: string;
  message: string;
  sentAt?: string;
};

const SITE_URL = "https://ahsanbashir.dev";
const TIME_ZONE = "Asia/Karachi";

const COLOR = {
  paper: "#F8F5F0",
  card: "#FFFDF9",
  backdrop: "#ECE7DF",
  ink: "#1D1B18",
  muted: "#6B6257",
  accent: "#7C3A2D",
  rule: "#E4DCCF",
  navy: "#17263F",
  teal: "#1F6F6B",
  gold: "#C9A961",
  roseTint: "#F6E7E3",
  tealTint: "#E2F0EE",
  goldTint: "#F7EFD9",
};

const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatNow(): string {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIME_ZONE,
    timeZoneName: "short",
  }).format(new Date());
}

/** Collapses line breaks and repeated spaces in single-line fields. */
function singleLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function replyLink(name: string, email: string): string {
  const address = encodeURIComponent(email.trim()).replace(/%40/g, "@");
  const subject = encodeURIComponent("Re: Your message to Ahsan Bashir");
  const body = encodeURIComponent(`Hi ${singleLine(name)},\r\n\r\n`);
  return `mailto:${address}?subject=${subject}&body=${body}`;
}

/** Emoji icons need no image hosting and are not hit by image blocking. */
function detailRow(icon: string, tint: string, accent: string, label: string, value: string): string {
  return `<tr><td style="padding:0 0 10px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLOR.card}" style="table-layout:fixed; border:1px solid ${COLOR.rule}; border-collapse:separate; border-radius:8px; background-color:${COLOR.card};">
    <tr>
      <td width="68" align="center" valign="middle" style="width:68px; padding:12px 0;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="42" height="42" align="center" valign="middle" bgcolor="${tint}" aria-hidden="true" style="width:42px; height:42px; border-radius:21px; font-size:19px; line-height:42px;">${icon}</td></tr></table>
      </td>
      <td valign="middle" style="padding:12px 14px 12px 0; word-break:break-word;">
        <p style="margin:0; font-family:${SANS}; font-size:10px; line-height:16px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:${accent};">${label}</p>
        <p style="margin:2px 0 0; font-family:${SERIF}; font-size:16px; line-height:22px; color:${COLOR.ink};">${value}</p>
      </td>
    </tr>
  </table>
</td></tr>`;
}

export function renderContactEmail({ name, email, message, sentAt }: ContactTemplateData): string {
  const safeName = escapeHtml(singleLine(name));
  const safeEmail = escapeHtml(email.trim());
  const safeMessage = escapeHtml(message.trim()).replace(/\r\n|\r|\n/g, "<br />");
  const safeDate = escapeHtml(sentAt ?? formatNow());
  const safeReply = escapeHtml(replyLink(name, email));
  const preview = escapeHtml(singleLine(message).slice(0, 110));

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="light" />
<meta name="supported-color-schemes" content="light" />
<title>New message from ${safeName}</title>
<style>
  @media only screen and (max-width:620px) {
    .outer { padding:0 !important; }
    .pad { padding-left:20px !important; padding-right:20px !important; }
    .masthead { font-size:24px !important; line-height:30px !important; }
    .button { display:block !important; }
  }
</style>
</head>
<body style="margin:0; padding:0; background-color:${COLOR.backdrop}; -webkit-text-size-adjust:100%;">
<div style="display:none; max-height:0; overflow:hidden; mso-hide:all; font-size:1px; line-height:1px; color:${COLOR.backdrop};">${safeName}: ${preview}${"&#847;&zwnj;&nbsp;".repeat(60)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLOR.backdrop}">
<tr>
<td class="outer" align="center" style="padding:36px 16px;">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLOR.paper}" style="max-width:600px; background-color:${COLOR.paper}; border:1px solid ${COLOR.ink};">

  <tr><td style="font-size:0; line-height:0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${[COLOR.accent, COLOR.gold, COLOR.teal, "#4A7FC1"]
      .map((c) => `<td width="25%" height="6" bgcolor="${c}" style="height:6px; font-size:0; line-height:0;">&nbsp;</td>`)
      .join("")}</tr></table>
  </td></tr>

  <!-- Masthead -->
  <tr>
    <td class="pad" align="center" bgcolor="${COLOR.navy}" style="padding:30px 40px 24px; background-color:${COLOR.navy};">
      <p style="margin:0 0 12px; font-family:${SANS}; font-size:10px; line-height:14px; letter-spacing:4px; text-transform:uppercase; color:${COLOR.gold};">&#128240;&nbsp; Portfolio Contact Desk</p>
      <h1 class="masthead" style="margin:0; font-family:${SERIF}; font-size:32px; line-height:40px; font-weight:700; letter-spacing:0.5px; color:#FFFFFF;">The Ahsan Bashir Times</h1>
      <p style="margin:18px 0 0; padding:12px 0 0; border-top:3px double ${COLOR.gold}; font-family:${SANS}; font-size:10px; line-height:16px; letter-spacing:2px; text-transform:uppercase; color:#D5DBE6;">&#128338;&nbsp; ${safeDate}</p>
    </td>
  </tr>

  <!-- Headline -->
  <tr>
    <td class="pad" style="padding:32px 40px 10px;">
      <p style="margin:0 0 10px; font-family:${SANS}; font-size:10px; line-height:14px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:${COLOR.accent};">&#10024;&nbsp; New Enquiry</p>
      <h2 style="margin:0; font-family:${SERIF}; font-size:24px; line-height:32px; font-weight:400; color:${COLOR.ink}; word-break:break-word;">${safeName} sent you a message</h2>
    </td>
  </tr>

  <!-- Sender -->
  <tr>
    <td class="pad" style="padding:6px 40px 0;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed;">
        ${detailRow("&#128100;", COLOR.roseTint, COLOR.accent, "From", `<strong>${safeName}</strong>`)}
        ${detailRow("&#9993;&#65039;", COLOR.tealTint, COLOR.teal, "Email", `<a href="${safeReply}" style="color:${COLOR.teal}; text-decoration:underline;">${safeEmail}</a>`)}
      </table>
    </td>
  </tr>

  <!-- Message -->
  <tr>
    <td class="pad" style="padding:16px 40px 0;">
      <p style="margin:0 0 10px; font-family:${SANS}; font-size:10px; line-height:14px; letter-spacing:2px; text-transform:uppercase; font-weight:700; color:${COLOR.navy};">&#128172;&nbsp; Message</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLOR.goldTint}" style="table-layout:fixed;">
        <tr>
          <td style="padding:22px 24px; border-left:4px solid ${COLOR.gold}; font-family:${SERIF}; font-size:16px; line-height:27px; color:${COLOR.ink}; word-wrap:break-word; word-break:break-word;">${safeMessage}</td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- Reply button -->
  <tr>
    <td class="pad" align="center" style="padding:28px 40px 34px;">
      <a class="button" href="${safeReply}" style="display:inline-block; padding:15px 34px; background-color:${COLOR.accent}; border:1px solid ${COLOR.accent}; border-radius:6px; font-family:${SANS}; font-size:11px; line-height:16px; font-weight:700; letter-spacing:2.5px; text-transform:uppercase; text-align:center; text-decoration:none; color:#FFFFFF; mso-padding-alt:0;"><!--[if mso]>&nbsp;&nbsp;&nbsp;&nbsp;<![endif]-->&#8617;&#65038;&nbsp; Reply by Email<!--[if mso]>&nbsp;&nbsp;&nbsp;&nbsp;<![endif]--></a>
    </td>
  </tr>

  <!-- Footer -->
  <tr>
    <td class="pad" align="center" style="padding:0 40px 28px;">
      <p style="margin:0; padding-top:22px; border-top:3px double ${COLOR.gold}; font-family:${SERIF}; font-size:15px; line-height:22px; font-weight:700; color:${COLOR.ink};">Ahsan Bashir</p>
      <p style="margin:4px 0 12px; font-family:${SANS}; font-size:10px; line-height:16px; letter-spacing:2px; text-transform:uppercase; color:${COLOR.accent};">Full-Stack &amp; Shopify Developer</p>
      <p style="margin:0; font-family:${SANS}; font-size:11px; line-height:18px; color:${COLOR.muted};"><a href="${SITE_URL}" style="color:${COLOR.teal}; text-decoration:underline;">&#127760;&nbsp;ahsanbashir.dev</a> &nbsp;&middot;&nbsp; &#128205;&nbsp;Faisalabad, Pakistan</p>
    </td>
  </tr>

</table>
<!--[if mso]></td></tr></table><![endif]-->
<p style="margin:14px 0 0; font-family:${SANS}; font-size:11px; line-height:16px; color:${COLOR.muted};">Sent from the contact form on ahsanbashir.dev</p>
</td>
</tr>
</table>
</body>
</html>`;
}

/** Plain-text alternative. Send it alongside the HTML. */
export function renderContactText({ name, email, message, sentAt }: ContactTemplateData): string {
  return [
    "THE AHSAN BASHIR TIMES",
    "Portfolio Contact Desk",
    sentAt ?? formatNow(),
    "",
    `From:  ${singleLine(name)}`,
    `Email: ${email.trim()}`,
    "",
    "Message:",
    message.trim(),
    "",
    "--",
    `Sent from the contact form on ${SITE_URL}`,
  ].join("\n");
}