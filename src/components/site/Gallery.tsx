import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import SocialCards from "@/components/ui/card-fan-carousel";

const GALLERY_CARDS = [
  {
    imgUrl: "/g1.jpg",
    alt: "Corte navalhado com luzes",
    objectPosition: "40% 20%",
  },
  {
    imgUrl: "/g2.jpg",
    alt: "Degradê com barba aparada",
    objectPosition: "35% 30%",
  },
  {
    imgUrl: "/g3.jpg",
    alt: "Corte cacheado com degradê",
    objectPosition: "55% 25%",
  },
  {
    imgUrl: "/g4.jpg",
    alt: "Fade traseiro com acabamento",
    objectPosition: "50% 20%",
  },
  {
    imgUrl: "/g5.jpg",
    alt: "Corte com design navalhado",
    objectPosition: "38% 25%",
  },
  {
    imgUrl: "/g6.png",
    alt: "Cacheado com arabescos na navalha",
    objectPosition: "50% 18%",
  },
  {
    imgUrl: "/g7.png",
    alt: "Platinado com degradê",
    objectPosition: "50% 35%",
  },
  {
    imgUrl: "/g8.png",
    alt: "Degradê com detalhe navalhado",
    objectPosition: "50% 28%",
  },
];

export function Gallery() {
  return (
    <section id="galeria" className="border-t border-gold-glow section-glow-top py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            <Camera className="h-4 w-4" /> Galeria
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            Nosso trabalho
          </h2>
          <p className="mt-4 text-muted-foreground">
            Clique em qualquer foto para destacá-la. Uma prévia real dos nossos atendimentos.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10"
        >
          <SocialCards cards={GALLERY_CARDS} />
        </motion.div>
      </div>
    </section>
  );
}
