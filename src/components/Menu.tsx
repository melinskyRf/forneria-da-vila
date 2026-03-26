import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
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
  { name: "Calabresa Artesanal", price: "R$ 46", description: "Calabresa defumada, cebola roxa caramelizada", image: pizzaCalabresa, badge: "Mais Pedida" },
  { name: "Portuguesa", price: "R$ 48", description: "Presunto, ovos de codorna, cebola, azeitonas", image: pizzaPortuguesa },
  { name: "Quattro Formaggi", price: "R$ 52", description: "Gorgonzola, provolone, parmesão, búfala", image: pizzaQuatroQueijos },
  { name: "Frango c/ Catupiry", price: "R$ 48", description: "Frango desfiado, catupiry original, milho", image: pizzaFrangoCatupiry },
  { name: "Bacon Crocante", price: "R$ 54", description: "Bacon artesanal, cebola crispy, cheddar", image: pizzaBacon, badge: "Novidade" },
];

const Menu = () => {
  return (
    <section id="cardapio" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Nosso Cardápio
          </h2>
          <p className="text-muted-foreground">
            Pizzas individuais (~30cm). Massa de fermentação natural, forno a lenha.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pizzas.map((pizza, index) => (
            <motion.div
              key={pizza.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {pizza.badge && (
                  <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2.5 py-1 rounded-full">
                    {pizza.badge}
                  </span>
                )}
                <span className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm text-foreground font-bold px-2.5 py-1 rounded-full text-sm">
                  {pizza.price}
                </span>
              </div>
              
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-foreground mb-1">
                  {pizza.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {pizza.description}
                </p>
                <Button className="w-full" size="sm" asChild>
                  <a
                    href={`https://wa.me/5511999999999?text=Quero pedir: ${pizza.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Pedir agora
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-muted-foreground text-sm mb-3">
            Temos também entradas, bebidas e sobremesas.
          </p>
          <Button variant="outline" asChild>
            <Link to="/cardapio-completo">
              Ver cardápio completo
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
