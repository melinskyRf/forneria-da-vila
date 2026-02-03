import { Star } from "lucide-react";

const reviews = [
  {
    name: "Fernanda Oliveira",
    text: "A melhor pizza que já comi em SP. A massa de fermentação longa faz toda diferença. Virei cliente fiel.",
    source: "Google",
    date: "Nov 2024",
  },
  {
    name: "Marcos Tanaka",
    text: "Ambiente aconchegante e atendimento impecável. A Quattro Formaggi é imperdível. Preço justo pelo que entrega.",
    source: "Google",
    date: "Out 2024",
  },
  {
    name: "Carolina Mendes",
    text: "Pedi delivery e chegou em 35min, ainda bem quente. A calabresa artesanal é diferenciada, nada parecido com as outras.",
    source: "iFood",
    date: "Nov 2024",
  },
];

const Reviews = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="font-display text-3xl font-bold text-foreground mb-4">
            O que dizem sobre nós
          </h2>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-sm">4.8 de 5 • 847 avaliações no Google</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-card border border-border rounded-lg p-6"
            >
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground text-sm mb-4 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">{review.name}</span>
                <span className="text-muted-foreground text-xs">
                  {review.source} • {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
