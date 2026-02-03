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
  description: string;
  image: string;
}

const pizzas: Pizza[] = [
  { 
    name: "Margherita", 
    price: "R$ 42", 
    description: "Molho de tomate San Marzano, mussarela de búfala, manjericão fresco e azeite extravirgem", 
    image: pizzaMussarela 
  },
  { 
    name: "Calabresa Artesanal", 
    price: "R$ 46", 
    description: "Calabresa defumada em casa, cebola roxa caramelizada e pimenta calabresa", 
    image: pizzaCalabresa 
  },
  { 
    name: "Portuguesa", 
    price: "R$ 48", 
    description: "Presunto parma, ovos de codorna, cebola, azeitonas portuguesas e mussarela", 
    image: pizzaPortuguesa 
  },
  { 
    name: "Quattro Formaggi", 
    price: "R$ 52", 
    description: "Gorgonzola, provolone curado, parmesão 24 meses e mussarela de búfala", 
    image: pizzaQuatroQueijos 
  },
  { 
    name: "Frango com Catupiry", 
    price: "R$ 48", 
    description: "Frango desfiado ao molho, catupiry original, milho e orégano fresco", 
    image: pizzaFrangoCatupiry 
  },
  { 
    name: "Bacon Crocante", 
    price: "R$ 54", 
    description: "Bacon artesanal crocante, cebola crispy, mussarela e cheddar inglês", 
    image: pizzaBacon 
  },
];

const Menu = () => {
  return (
    <section id="cardapio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="font-display text-3xl font-bold text-foreground mb-4">
            Cardápio
          </h2>
          <p className="text-muted-foreground">
            Todas as pizzas são individuais (aprox. 30cm). Massa de fermentação natural, assadas em forno a lenha.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pizzas.map((pizza) => (
            <div
              key={pizza.name}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display font-semibold text-foreground">
                    {pizza.name}
                  </h3>
                  <span className="font-semibold text-primary whitespace-nowrap">
                    {pizza.price}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {pizza.description}
                </p>
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <a
                    href={`https://wa.me/5511999999999?text=Olá, gostaria de pedir: ${pizza.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Adicionar ao pedido
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-sm text-muted-foreground">
            Consulte nosso cardápio completo com entradas, bebidas e sobremesas pelo WhatsApp
          </p>
        </div>
      </div>
    </section>
  );
};

export default Menu;
