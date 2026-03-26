import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

import pizzaCalabresa from "@/assets/pizza-calabresa.jpg";
import pizzaMussarela from "@/assets/pizza-mussarela.jpg";
import pizzaPortuguesa from "@/assets/pizza-portuguesa.jpg";
import pizzaQuatroQueijos from "@/assets/pizza-quatro-queijos.jpg";
import pizzaFrangoCatupiry from "@/assets/pizza-frango-catupiry.jpg";
import pizzaBacon from "@/assets/pizza-bacon.jpg";

const pizzas = [
  { name: "Margherita", price: "R$ 42", description: "Molho San Marzano, búfala, manjericão", image: pizzaMussarela },
  { name: "Calabresa Artesanal", price: "R$ 46", description: "Calabresa defumada, cebola roxa caramelizada", image: pizzaCalabresa },
  { name: "Portuguesa", price: "R$ 48", description: "Presunto, ovos de codorna, cebola, azeitonas", image: pizzaPortuguesa },
  { name: "Quattro Formaggi", price: "R$ 52", description: "Gorgonzola, provolone, parmesão, búfala", image: pizzaQuatroQueijos },
  { name: "Frango c/ Catupiry", price: "R$ 48", description: "Frango desfiado, catupiry original, milho", image: pizzaFrangoCatupiry },
  { name: "Bacon Crocante", price: "R$ 54", description: "Bacon artesanal, cebola crispy, cheddar", image: pizzaBacon },
];

const Menu = () => {
  return (
    <section id="cardapio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <h2 className="font-display text-3xl font-bold text-foreground mb-2">Cardápio</h2>
          <p className="text-muted-foreground">
            Pizzas individuais (~30cm), massa fermentação natural, forno a lenha.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl">
          {pizzas.map((pizza) => (
            <div
              key={pizza.name}
              className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary/30 transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <div className="flex items-baseline justify-between mb-1">
                  <h3 className="font-display text-lg text-foreground">{pizza.name}</h3>
                  <span className="text-primary font-semibold">{pizza.price}</span>
                </div>
                <p className="text-muted-foreground text-sm mb-3">{pizza.description}</p>
                <Button size="sm" className="w-full" asChild>
                  <a
                    href={`https://wa.me/5511999999999?text=Quero pedir: ${pizza.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 mr-1.5" />
                    Pedir
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Button variant="outline" asChild>
            <Link to="/cardapio-completo">Ver cardápio completo →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
