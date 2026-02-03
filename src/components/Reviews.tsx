import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Fernanda Oliveira",
    text: "A melhor pizza que já comi em SP. A massa de fermentação longa faz toda diferença. Virei cliente fiel.",
    source: "Google",
    date: "Nov 2024",
    avatar: "F"
  },
  {
    name: "Marcos Tanaka",
    text: "Ambiente aconchegante e atendimento impecável. A Quattro Formaggi é imperdível. Preço justo pelo que entrega.",
    source: "Google",
    date: "Out 2024",
    avatar: "M"
  },
  {
    name: "Carolina Mendes",
    text: "Pedi delivery e chegou em 35min, ainda bem quente. A calabresa artesanal é diferenciada, nada parecido com as outras.",
    source: "iFood",
    date: "Nov 2024",
    avatar: "C"
  },
];

const Reviews = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pattern-dots opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Depoimentos</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            O que dizem sobre nós
          </h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-foreground font-semibold">4.8</span>
            <span className="text-muted-foreground">• 847 avaliações no Google</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="bg-card border border-border/50 rounded-2xl p-8 relative shadow-card hover:shadow-elevated transition-all duration-300"
            >
              {/* Quote icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-warm">
                  <Quote className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>

              <div className="flex mb-4 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-foreground mb-6 leading-relaxed italic">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">{review.avatar}</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {review.source} • {review.date}
                  </p>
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
