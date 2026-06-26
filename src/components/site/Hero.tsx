import { motion } from "framer-motion";
import { MessageCircle, Star, ArrowDown } from "lucide-react";
import { Logo } from "./Logo";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20"
    >
      {/* glow backdrop */}
      <div className="pointer-events-none absolute inset-0">
        {/* Radial gradient — fades to the actual background colour so there is
            never a visible hard edge or "black patch" on any screen size.     */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 120% 80% at 50% 20%, oklch(0.79 0.12 85 / 16%) 0%, oklch(0.79 0.12 85 / 5%) 45%, oklch(0.16 0.006 70) 85%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--gold) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <Logo className="h-28 w-28 rounded-xl object-contain shadow-elegant" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wide text-primary"
        >
          <Star className="h-3.5 w-3.5 fill-primary" />
          {SITE.rating} estrelas no Google · {SITE.city}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 font-display text-5xl font-bold leading-tight text-foreground sm:text-6xl md:text-7xl"
        >
          Aranda <span className="text-gradient-gold">Barbearia</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground"
        >
          {SITE.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer inline-flex w-full items-center justify-center gap-2 rounded-md bg-gradient-gold px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-gold transition-transform hover:scale-[1.03] sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" />
            Agendar pelo WhatsApp
          </a>
          <a
            href="#servicos"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-primary/50 px-7 py-3.5 text-base font-semibold text-primary transition-colors hover:bg-primary/10 sm:w-auto"
          >
            Ver serviços
          </a>
        </motion.div>
      </div>

      <a
        href="#sobre"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
        aria-label="Rolar para baixo"
        style={{ willChange: "transform", WebkitBackfaceVisibility: "hidden", backfaceVisibility: "hidden" }}
      >
        <ArrowDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
