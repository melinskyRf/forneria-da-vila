import { Button } from "@/components/ui/button";
import promoDuasPizzas from "@/assets/promo-duas-pizzas.jpg";
import promoPizzaRefri from "@/assets/promo-pizza-refri.jpg";

const promos = [
  {
    title: "Terça em Dobro",
    description: "Leve 2 pizzas tradicionais pelo preço de 1,5. Válido para retirada no balcão.",
    image: promoDuasPizzas,
    terms: "Terças-feiras, das 18h às 22h",
  },
  {
    title: "Combo Almoço",
    description: "Pizza individual + refrigerante 350ml + sobremesa do dia.",
    image: promoPizzaRefri,
    price: "R$ 39,90",
    terms: "Seg a Sex, das 12h às 15h",
  },
];

const Promotions = () => {
  return (
    <section id="promocoes" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="font-display text-3xl font-bold text-foreground mb-4">
            Promoções
          </h2>
          <p className="text-muted-foreground">
            Ofertas especiais para você aproveitar durante a semana.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {promos.map((promo) => (
            <div
              key={promo.title}
              className="bg-card border border-border rounded-lg overflow-hidden"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {promo.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {promo.description}
                </p>
                
                {promo.price && (
                  <p className="text-2xl font-bold text-primary mb-3">
                    {promo.price}
                  </p>
                )}
                
                <p className="text-xs text-muted-foreground mb-4">
                  {promo.terms}
                </p>
                
                <Button size="sm" asChild>
                  <a
                    href={`https://wa.me/5511999999999?text=Olá, quero saber mais sobre: ${promo.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Saiba mais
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
