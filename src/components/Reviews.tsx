import { Star } from "lucide-react";

const reviews = [
  { name: "Fernanda O.", text: "A massa de fermentação longa faz toda diferença. Virei cliente fiel.", source: "Google" },
  { name: "Marcos T.", text: "Ambiente bom e a Quattro Formaggi é imperdível. Preço justo.", source: "Google" },
  { name: "Carolina M.", text: "Delivery chegou em 35min, pizza quente. A calabresa artesanal é diferenciada.", source: "iFood" },
];

const Reviews = () => (
  <section className="py-20 bg-secondary/30">
    <div className="container mx-auto px-4">
      <div className="flex items-baseline gap-4 mb-10">
        <h2 className="font-display text-3xl font-bold text-foreground">Avaliações</h2>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
            ))}
          </div>
          4.8 no Google
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-5 max-w-4xl">
        {reviews.map((r) => (
          <div key={r.name} className="bg-card border border-border rounded-lg p-5">
            <p className="text-foreground mb-4 leading-relaxed">"{r.text}"</p>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-7 h-7 bg-muted rounded-full flex items-center justify-center text-xs font-semibold text-muted-foreground">
                {r.name[0]}
              </div>
              <span className="text-foreground font-medium">{r.name}</span>
              <span className="text-muted-foreground">• {r.source}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;
