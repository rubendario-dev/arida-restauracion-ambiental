function isMobileDevice() {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}

const DEFAULT_MESSAGE =
  "Hola, me gustaría solicitar información sobre sus servicios de restauración ambiental.";

// Mobile devices are assumed to have WhatsApp installed, so we hand off to
// wa.me with a pre-filled message. Everywhere else we fall back to a mailto:
// link with a pre-filled subject/body, since desktops rarely have WhatsApp.
export function getContactAction(company: { phone: string; email: string }): {
  href: string;
  target?: "_blank";
} {
  if (isMobileDevice()) {
    // Mexico country code + 10-digit number, no extra "1" (WhatsApp dropped
    // that requirement for MX mobile numbers). Adjust if this number's
    // WhatsApp account still expects the old 521 format.
    const digits = company.phone.replace(/\D/g, "");
    return {
      href: `https://wa.me/52${digits}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`,
      target: "_blank",
    };
  }

  const subject = "Solicitud de información — Árida Restauración Ambiental";
  return {
    href: `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(DEFAULT_MESSAGE)}`,
  };
}
