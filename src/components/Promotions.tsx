import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";
import promoDuasPizzas from "@/assets/promo-duas-pizzas.jpg";
import promoPizzaRefri from "@/assets/promo-pizza-refri.jpg";

const promos = [
  {
    title: "Terça em Dobro",
    description: "2 pizzas tradicionais pelo preço de 1,5. Retirada no balcão.",
    image: promoDuasPizzas,
    terms: "Terças, 18h às 22h",
  },
  {
    title: "Combo Almoço",
    description: "Pizza individual + refri + sobremesa por R$ 39,90.",
    image: promoPizzaRefri,
    terms: "Seg a Sex, 12h às 15h",
  },
];

const Promotions = () => {
  return (
    <section id="promocoes" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <h2 className="font-display text-3xl font-bold text-foreground mb-2">Promoções</h2>
          <p className="text-muted-foreground">Ofertas da semana.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 max-w-3xl">
          {promos.map((promo) => (
            <div key={promo.title} className="bg-card rounded-lg overflow-hidden border border-border">
              <div className="aspect-video overflow-hidden">
                <img src={promo.image} alt={promo.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-foreground mb-2">{promo.title}</h3>
                <p className="text-muted-foreground text-sm mb-3">{promo.description}</p>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                  <Clock className="w-3.5 h-3.5" />
                  {promo.terms}
                </div>
                <Button size="sm" className="w-full" asChild>
                  <a
                    href={`https://wa.me/5511999999999?text=Quero a promoção: ${promo.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Quero essa
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promotions;
