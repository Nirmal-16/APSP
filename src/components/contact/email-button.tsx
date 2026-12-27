"use client";

import { realEmail } from "@/lib/email";

// Opens the visitor's mail app like a mailto link, but the real address is
// only put together on click — it never appears in the page's HTML.
export function EmailButton({
  address,
  subject,
  className,
  children,
}: Readonly<{ address: string; subject?: string; className: string; children: React.ReactNode }>) {
  function openMail() {
    const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
    window.location.assign(`mailto:${realEmail(address)}${query}`);
  }

  return (
    <button type="button" onClick={openMail} className={`cursor-pointer ${className}`}>
      {children}
    </button>
  );
}
