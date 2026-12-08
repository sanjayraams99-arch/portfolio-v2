/**
 * Gmail compose links work in any browser — no local mail app required.
 * The address still lives in one place: site.email in content.js.
 */
export function gmailLink(to) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}`;
}

export function gmailCompose(to, subject = '', body = '') {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    to,
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
