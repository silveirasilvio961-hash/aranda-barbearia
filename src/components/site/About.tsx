import { motion } from "framer-motion";
import { Heart, Star } from "lucide-react";
import { SITE } from "@/lib/site";
import aboutPhoto from "@/assets/gallery-3.jpg";

export function About() {
  return (
    <section id="sobre" className="border-t border-gold-glow section-glow-bottom py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl border border-border shadow-elegant"
        >
          <img
            src={aboutPhoto}
            alt="Ambiente da Aranda Barbearia"
            loading="lazy"
            width={800}
            height={800}
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Sobre nós
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            Cuidado masculino com{" "}
            <span className="text-gradient-gold">acolhimento</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            A Aranda Barbearia é um espaço moderno de cuidado masculino,
            comandado por uma empreendedora. Um ambiente acolhedor, inclusivo e
            seguro para a comunidade LGBTQ+ e pessoas transgênero — ótimo também
            para ir com a família e as crianças.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <div className="flex items-center gap-3 rounded-xl border border-primary/30 bg-card px-5 py-4" style={{ boxShadow: "inset 0 0 0 1px oklch(0.79 0.12 85 / 8%), 0 0 20px -8px oklch(0.79 0.12 85 / 25%)" }}>
              <Star className="icon-glow-pulse h-6 w-6 fill-primary text-primary" />
              <div>
                <p className="font-display text-2xl font-bold text-foreground">
                  {SITE.rating}
                </p>
                <p className="text-xs text-muted-foreground">no Google</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-4">
              <Heart className="h-6 w-6 text-primary" />
              <div>
                <p className="font-display text-base font-semibold text-foreground">
                  Espaço seguro
                </p>
                <p className="text-xs text-muted-foreground">
                  inclusivo e respeitoso
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
