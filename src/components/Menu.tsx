import { Button } from "@/components/ui/button";

import pizzaCalabresa from "@/assets/pizza-calabresa.jpg";
import pizzaMussarela from "@/assets/pizza-mussarela.jpg";
import pizzaPortuguesa from "@/assets/pizza-portuguesa.jpg";
import pizzaQuatroQueijos from "@/assets/pizza-quatro-queijos.jpg";
import pizzaFrangoCatupiry from "@/assets/pizza-frango-catupiry.jpg";
import pizzaBacon from "@/assets/pizza-bacon.jpg";

interface Pizza {
  name: string;
  price: string;
  description?: string;
  image: string;
}

interface MenuCategory {
  title: string;
  pizzas: Pizza[];
}

const menuData: MenuCategory[] = [
  {
    title: "Tradicionais",
    pizzas: [
      { name: "Calabresa", price: "R$ 39,90", description: "Calabresa fatiada, cebola e orégano", image: pizzaCalabresa },
      { name: "Mussarela", price: "R$ 36,90", description: "Mussarela especial e orégano", image: pizzaMussarela },
      { name: "Portuguesa", price: "R$ 44,90", description: "Presunto, ovos, cebola, ervilha e mussarela", image: pizzaPortuguesa },
    ],
  },
  {
    title: "Especiais",
    pizzas: [
      { name: "Quatro Queijos", price: "R$ 46,90", description: "Mussarela, provolone, parmesão e gorgonzola", image: pizzaQuatroQueijos },
      { name: "Frango c/ Catupiry", price: "R$ 45,90", description: "Frango desfiado com catupiry cremoso", image: pizzaFrangoCatupiry },
      { name: "Bacon Supreme", price: "R$ 47,90", description: "Bacon crocante, mussarela e cheddar", image: pizzaBacon },
    ],
  },
];

const Menu = () => {
  return (
    <section id="cardapio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Nosso Cardápio
          </h2>
          <p className="text-muted-foreground">
            Feitas na hora, assadas em forno a lenha
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {menuData.map((category) => (
            <div key={category.title}>
              <h3 className="font-display text-xl font-bold text-foreground mb-5 pb-2 border-b border-border">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.pizzas.map((pizza) => (
                  <div
                    key={pizza.name}
                    className="flex gap-4 p-3 rounded-xl hover:bg-card transition-colors group"
                  >
                    {/* Pizza Image */}
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={pizza.image}
                        alt={pizza.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    
                    {/* Pizza Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display font-semibold text-foreground">
                          {pizza.name}
                        </h4>
                        <span className="font-bold text-primary whitespace-nowrap">
                          {pizza.price}
                        </span>
                      </div>
                      {pizza.description && (
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {pizza.description}
                        </p>
                      )}
                      <Button 
                        variant="link" 
                        size="sm" 
                        className="p-0 h-auto text-primary mt-2" 
                        asChild
                      >
                        <a
                          href={`https://wa.me/5511999999999?text=Oi! Quero uma ${pizza.name}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Pedir →
                        </a>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
