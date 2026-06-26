import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { REVIEWS, SITE } from "@/lib/site";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section id="avaliacoes" className="border-t border-gold-glow section-glow-bottom py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Avaliações
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            O que dizem nossos clientes
          </h2>
          <div className="mt-5 inline-flex items-center gap-3 rounded-full border border-primary/40 bg-primary/10 px-5 py-2">
            <span className="font-display text-2xl font-bold text-primary">
              {SITE.rating}
            </span>
            <Stars count={5} />
            <span className="text-sm text-muted-foreground">média no Google</span>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <motion.figure
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative rounded-2xl border border-border bg-card p-7"
            >
              <Quote className="h-8 w-8 text-primary/30" />
              <blockquote className="mt-4 text-foreground/90">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between border-t border-border/60 pt-4">
                <span className="font-semibold text-foreground">
                  {review.name}
                </span>
                <Stars count={review.stars} />
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
