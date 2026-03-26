import { Star } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Fernanda O.",
    text: "A massa de fermentação longa faz toda diferença. Virei cliente fiel, peço toda semana.",
    source: "Google",
  },
  {
    name: "Marcos T.",
    text: "Ambiente aconchegante e a Quattro Formaggi é imperdível. Preço justo pelo que entrega.",
    source: "Google",
  },
  {
    name: "Carolina M.",
    text: "Pedi delivery e chegou em 35min, ainda quente. A calabresa artesanal é diferenciada.",
    source: "iFood",
  },
];

const Reviews = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            O que dizem sobre nós
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-foreground font-semibold">4.8</span>
            <span className="text-muted-foreground text-sm">no Google</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border/50 rounded-xl p-6 shadow-card"
            >
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-foreground mb-4 leading-relaxed">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-3 pt-3 border-t border-border/50">
                <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-semibold text-sm">{review.name[0]}</span>
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.source}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
