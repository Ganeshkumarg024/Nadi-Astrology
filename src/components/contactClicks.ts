// Aggregate clicks only. Never pass a URL, form field or phone number.
export function countContact(channel: "call" | "whatsapp") {
  if (location.origin !== "https://vaitheeswarankoilsivanadijothidam.com") return;
  void fetch("/api/contact-click/", {
    method: "POST", keepalive: true, credentials: "omit", referrerPolicy: "no-referrer",
    headers: { "X-Contact-Click": channel },
  }).catch(() => {});
}

export function onContactClick(event: MouseEvent) {
  if (!event.isTrusted || !(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!link) return;
  if (link.protocol === "tel:") countContact("call");
  if (link.protocol === "https:" && link.hostname === "wa.me") countContact("whatsapp");
}
