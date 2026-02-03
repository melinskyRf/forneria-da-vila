import { Button } from "@/components/ui/button";
import { Tag } from "lucide-react";

const promos = [
  {
    emoji: "🍕",
    title: "2 Médias por R$ 69,90",
    description: "Escolha 2 pizzas médias tradicionais",
    highlight: "Economia de R$ 20!",
  },
  {
    emoji: "🥤",
    title: "Pizza + Refri por R$ 49,90",
    description: "1 pizza média + refrigerante 2L",
    highlight: "Combo perfeito!",
  },
];

const Promotions = () => {
  return (
    <section id="promocoes" className="py-20 bg-gradient-warm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-medium mb-4 backdrop-blur-sm">
            <Tag className="w-4 h-4" />
            Promoções Especiais
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Aproveite nossas ofertas!
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {promos.map((promo, index) => (
            <div
              key={promo.title}
              className="bg-background/95 backdrop-blur-sm rounded-2xl p-8 shadow-elevated animate-fade-in group hover:scale-105 transition-transform duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="text-5xl mb-4 block">{promo.emoji}</span>
              <span className="inline-block px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold mb-4">
                {promo.highlight}
              </span>
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                {promo.title}
              </h3>
              <p className="text-muted-foreground mb-6">{promo.description}</p>
              <Button variant="default" className="w-full" asChild>
                <a
                  href={`https://wa.me/5511999999999?text=Olá! Quero aproveitar a promoção: ${promo.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quero essa promo!
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promotions;
