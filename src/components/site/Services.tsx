import { motion } from "framer-motion";
import { Scissors, MessageCircle } from "lucide-react";
import { SERVICES, SITE } from "@/lib/site";

export function Services() {
  return (
    <section id="servicos" className="border-t border-gold-glow section-glow-top py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Serviços
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            O que oferecemos
          </h2>
          <p className="mt-4 text-muted-foreground">
            Cortes, barba e cuidados feitos com técnica e atenção aos detalhes.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/60 hover:shadow-gold"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-gradient-gold group-hover:text-primary-foreground">
                <Scissors className="h-5 w-5" />
              </span>
              <span className="font-medium text-foreground">{service}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-md bg-gradient-gold px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-gold transition-transform hover:scale-[1.03]"
          >
            <MessageCircle className="h-5 w-5" />
            Agendar um horário
          </a>
        </div>
      </div>
    </section>
  );
}
