import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import type { Messages } from "@/content/types";
import { ADDRESS, EMAIL_HELLO, EMAIL_SALES, MAPS_URL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export function SiteFooter({ footer }: { footer: Messages["footer"] }) {
  return (
    <footer className="relative overflow-hidden bg-footer text-mint">
      <div aria-hidden className="orb orb-teal animate-drift bottom-[-18rem] left-1/2 -translate-x-1/2 opacity-80" />
      <div className="wrap relative grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-md text-3xl font-extrabold tracking-tight text-white">
            {footer.tagline}
          </p>
          <p className="mt-3 max-w-md text-note">{footer.blurb}</p>
        </div>
        <div>
          <p className="text-sm font-bold text-white">{footer.contact}</p>
          <ul className="mt-4 space-y-3">
            <li>
              <a className="block rounded-xl border border-white/15 bg-white/5 px-4 py-3 hover:bg-white/10" href={`tel:${PHONE_TEL}`}>
                <span className="block font-extrabold text-white">{PHONE_DISPLAY}</span>
                <span className="text-sm text-note">{footer.salesLabel}</span>
              </a>
            </li>
            <li>
              <a className="block rounded-xl border border-white/15 bg-white/5 px-4 py-3 hover:bg-white/10" href={`mailto:${EMAIL_SALES}`}>
                <span className="block font-extrabold text-white">{EMAIL_SALES}</span>
                <span className="text-sm text-note">{footer.salesLabel}</span>
              </a>
            </li>
            <li>
              <a className="block rounded-xl border border-white/15 bg-white/5 px-4 py-3 hover:bg-white/10" href={`mailto:${EMAIL_HELLO}`}>
                <span className="block font-extrabold text-white">{EMAIL_HELLO}</span>
                <span className="text-sm text-note">{footer.helloLabel}</span>
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold text-white">{footer.addressLabel}</p>
          <a className="mt-4 block text-note hover:text-white" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            {ADDRESS[0]}
            <br />
            {ADDRESS[1]}
          </a>
          <div className="mt-6 flex gap-4 text-sm font-semibold">
            <Link href="/privacy" className="hover:text-white">
              {footer.privacy}
            </Link>
            <Link href="/terms" className="hover:text-white">
              {footer.terms}
            </Link>
          </div>
        </div>
      </div>
      <div className="wrap relative border-t border-white/15 py-6 text-sm text-note">{footer.rights}</div>
    </footer>
  );
}
