import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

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
    <section id="cardapio" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm text-muted-foreground uppercase tracking-widest mb-4">
            Cardápio
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Feitas na hora, assadas em forno a lenha
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {menuData.map((category, categoryIndex) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
            >
              <h3 className="font-display text-lg font-semibold text-foreground mb-6 pb-3 border-b border-border">
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.pizzas.map((pizza, index) => (
                  <motion.div
                    key={pizza.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    whileHover={{ x: 4 }}
                    className="group flex gap-4 p-3 -mx-3 rounded-xl hover:bg-muted/50 transition-all cursor-pointer"
                  >
                    {/* Pizza Image */}
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-border">
                      <img
                        src={pizza.image}
                        alt={pizza.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    
                    {/* Pizza Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {pizza.name}
                        </h4>
                        <span className="font-semibold text-primary whitespace-nowrap text-sm">
                          {pizza.price}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-1 mb-2">
                        {pizza.description}
                      </p>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-auto p-0 text-xs text-muted-foreground hover:text-primary hover:bg-transparent"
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
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
