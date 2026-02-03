import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Maria Silva",
    text: "Entrega rápida e pizza perfeita. Melhor da região!",
    rating: 5,
  },
  {
    name: "João Santos",
    text: "Melhor da cidade. A massa é incrível, sabor de forno a lenha de verdade.",
    rating: 5,
  },
  {
    name: "Ana Costa",
    text: "Sempre peço aqui. Nunca me decepciona! Atendimento nota 10.",
    rating: 5,
  },
];

const Reviews = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Avaliações
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que nossos clientes dizem
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="bg-card rounded-2xl p-8 shadow-card relative animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20" />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-fire text-fire"
                  />
                ))}
              </div>
              <p className="text-foreground mb-6 italic">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-warm flex items-center justify-center text-primary-foreground font-bold">
                  {review.name[0]}
                </div>
                <span className="font-medium text-foreground">{review.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
