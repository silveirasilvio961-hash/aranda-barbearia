import { motion } from "framer-motion";
import { MapPin, Phone, Instagram, Clock, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

export function Contact() {
  return (
    <section id="contato" className="border-t border-gold-glow section-glow-top py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Contato
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            Onde nos encontrar
          </h2>
        </div>

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5"
          >
            <InfoRow icon={<MapPin className="h-5 w-5" />} title="Endereço">
              {SITE.address}
            </InfoRow>
            <InfoRow icon={<Phone className="h-5 w-5" />} title="Telefone / WhatsApp">
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                {SITE.phoneDisplay}
              </a>
            </InfoRow>
            <InfoRow icon={<Instagram className="h-5 w-5" />} title="Instagram">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                {SITE.instagramHandle}
              </a>
            </InfoRow>
            <InfoRow icon={<Clock className="h-5 w-5" />} title="Horário">
              {SITE.hours}
            </InfoRow>

            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-gradient-gold px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-gold transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="h-5 w-5" />
              Agendar pelo WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-h-[360px] overflow-hidden rounded-2xl border border-border shadow-elegant"
          >
            <iframe
              title="Mapa - Aranda Barbearia"
              src={SITE.mapsEmbed}
              className="h-full min-h-[360px] w-full"
              style={{ border: 0, filter: "grayscale(0.3) contrast(1.05)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {title}
        </p>
        <p className="mt-1 text-foreground">{children}</p>
      </div>
    </div>
  );
}
