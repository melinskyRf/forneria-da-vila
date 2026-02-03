import { Button } from "@/components/ui/button";
import promoDuasPizzas from "@/assets/promo-duas-pizzas.jpg";
import promoPizzaRefri from "@/assets/promo-pizza-refri.jpg";

const promos = [
  {
    title: "2 Médias por R$ 69,90",
    description: "Escolha 2 pizzas médias tradicionais do nosso cardápio",
    highlight: "Economia de R$ 20",
    image: promoDuasPizzas,
    oldPrice: "R$ 89,90",
  },
  {
    title: "Combo Família",
    description: "1 pizza grande + refrigerante 2L + borda recheada",
    highlight: "Mais pedido",
    image: promoPizzaRefri,
    price: "R$ 49,90",
  },
];

const Promotions = () => {
  return (
    <section id="promocoes" className="py-20 bg-wood">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-cream mb-2">
            Promoções da Semana
          </h2>
          <p className="text-cream/70">Válido de segunda a quinta</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {promos.map((promo, index) => (
            <div
              key={promo.title}
              className="bg-cream rounded-2xl overflow-hidden shadow-elevated group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wide">
                    {promo.highlight}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  {promo.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{promo.description}</p>
                
                <div className="flex items-center justify-between">
                  <div>
                    {promo.oldPrice && (
                      <span className="text-muted-foreground line-through text-sm mr-2">
                        {promo.oldPrice}
                      </span>
                    )}
                    <span className="text-2xl font-bold text-primary">
                      {promo.price || "R$ 69,90"}
                    </span>
                  </div>
                  <Button variant="default" size="sm" asChild>
                    <a
                      href={`https://wa.me/5511999999999?text=Oi! Quero a promoção: ${promo.title}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Pedir
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promotions;
