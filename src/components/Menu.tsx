import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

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
  badge?: string;
}

const pizzas: Pizza[] = [
  { 
    name: "Margherita", 
    price: "R$ 42", 
    description: "Molho de tomate San Marzano, mussarela de búfala, manjericão fresco e azeite extravirgem", 
    image: pizzaMussarela,
    badge: "Tradicional"
  },
  { 
    name: "Calabresa Artesanal", 
    price: "R$ 46", 
    description: "Calabresa defumada em casa, cebola roxa caramelizada e pimenta calabresa", 
    image: pizzaCalabresa,
    badge: "Mais Pedida"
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
    image: pizzaQuatroQueijos,
    badge: "Premium"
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
    image: pizzaBacon,
    badge: "Novidade"
  },
];

const Menu = () => {
  return (
    <section id="cardapio" className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Sabores exclusivos</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Nosso Cardápio
          </h2>
          <p className="text-muted-foreground text-lg">
            Todas as pizzas são individuais (aprox. 30cm). Massa de fermentação natural, assadas em forno a lenha.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pizzas.map((pizza, index) => (
            <motion.div
              key={pizza.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Badge */}
                {pizza.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-full shadow-warm">
                      {pizza.badge}
                    </span>
                  </div>
                )}

                {/* Price badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-background/95 backdrop-blur-sm text-foreground font-bold px-3 py-1.5 rounded-full shadow-lg text-sm">
                    {pizza.price}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  {pizza.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-5 line-clamp-2 leading-relaxed">
                  {pizza.description}
                </p>
                <Button className="w-full group/btn" asChild>
                  <a
                    href={`https://wa.me/5511999999999?text=Olá, gostaria de pedir: ${pizza.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ShoppingBag className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                    Pedir agora
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Quer ver o cardápio completo com entradas, bebidas e sobremesas?
          </p>
          <Button variant="outline" size="lg" asChild>
            <a href="https://wa.me/5511999999999?text=Olá, quero ver o cardápio completo!" target="_blank" rel="noopener noreferrer">
              Ver cardápio completo
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
