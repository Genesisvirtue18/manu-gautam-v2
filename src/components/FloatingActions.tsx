import { CLINIC, PhoneIcon, whatsappLink, WhatsAppIcon } from "@/lib/clinic";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:right-6">
      {/* WhatsApp */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with the clinic on WhatsApp"
        className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 transition-transform hover:scale-110"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping [animation-duration:2.5s]" aria-hidden="true" />
        <WhatsAppIcon className="relative h-6 w-6" />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
          WhatsApp clinic
        </span>
        <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white" aria-hidden="true">
          1
        </span>
      </a>

      {/* Call */}
      <a
        href={CLINIC.phonePrimaryTel}
        aria-label={`Call the clinic on ${CLINIC.phonePrimaryDisplay}`}
        className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-primary text-white shadow-xl shadow-primary/30 transition-transform hover:scale-110"
      >
        <PhoneIcon className="h-6 w-6" />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
          {CLINIC.phonePrimaryDisplay}
        </span>
      </a>
    </div>
  );
}
