import { MessageCircle, Phone } from "lucide-react";
import { Mesh } from "@/components/ui/mesh";
import { tealButton } from "@/lib/classes";
import type { Messages } from "@/content/types";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site";

export function Pricing({ pricing }: { pricing: Messages["pricing"] }) {
  return (
    <section id="pricing" className="relative overflow-hidden pb-20">
      <Mesh variant="light" />
      <div className="wrap relative">
        <div className="glass rounded-[28px] p-6 sm:p-10">
          <p className="text-sm font-bold text-teal">{pricing.kicker}</p>
          <h2 className="mt-3 max-w-2xl text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">
            {pricing.title}
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">{pricing.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a className={tealButton} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden className="size-5" />
              {pricing.whatsapp}
            </a>
            <a className="inline-flex items-center gap-2 font-extrabold text-ink" href={`tel:${PHONE_TEL}`}>
              <Phone aria-hidden className="size-4" />
              {pricing.phoneLabel} {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
