import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Carla M.",
    text: "Peço toda sexta. A calabresa é absurda de boa, e sempre chega quente mesmo morando longe.",
    rating: 5,
    date: "há 2 dias",
  },
  {
    name: "Ricardo P.",
    text: "Finalmente uma pizzaria que acerta na borda. Crocante por fora, macia por dentro. Sabor de pizza de verdade.",
    rating: 5,
    date: "há 1 semana",
  },
  {
    name: "Juliana S.",
    text: "Melhor custo-benefício da região. A promo de 2 médias é imbatível!",
    rating: 5,
    date: "há 3 dias",
  },
];

const Reviews = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-fire text-fire" />
              ))}
            </div>
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">4.9</span> • 2.347 avaliações
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="bg-card border border-border rounded-xl p-5 transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-fire text-fire" />
                  ))}
                </div>
                <p className="text-foreground text-sm mb-4 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground text-sm">{review.name}</span>
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
