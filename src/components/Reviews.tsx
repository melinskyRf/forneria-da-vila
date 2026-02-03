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
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-fire text-fire" />
              ))}
            </div>
            <p className="text-muted-foreground">
              <span className="font-bold text-foreground">4.9</span> baseado em 2.347 avaliações
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="bg-card border border-border rounded-xl p-5"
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
