import { motion } from "framer-motion";
import {
  ShieldCheck,
  Sparkles,
  Baby,
  Bath,
  CreditCard,
  type LucideIcon,
} from "lucide-react";

const AMENITIES: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: ShieldCheck,
    title: "Espaço seguro LGBTQ+ e trans",
    desc: "Ambiente inclusivo, respeitoso e acolhedor para todas as pessoas.",
  },
  {
    icon: Sparkles,
    title: "Empresa de empreendedora",
    desc: "Negócio comandado por uma mulher empreendedora.",
  },
  {
    icon: Baby,
    title: "Bom para crianças",
    desc: "Ótimo para ir com a família e atender os pequenos.",
  },
  {
    icon: Bath,
    title: "Banheiro disponível",
    desc: "Comodidade e conforto durante a sua visita.",
  },
  {
    icon: CreditCard,
    title: "Cartão e aproximação (NFC)",
    desc: "Aceita crédito, débito e pagamento por aproximação.",
  },
];

export function Amenities() {
  return (
    <section className="border-t border-gold-glow section-glow-top bg-card/40 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Comodidades
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            Diferenciais
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
              className="rounded-2xl border border-border bg-background p-7 transition-colors hover:border-primary/50"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-gold text-primary-foreground shadow-gold">
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
