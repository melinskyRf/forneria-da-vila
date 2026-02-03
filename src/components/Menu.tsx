import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// Import pizza images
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const Menu = () => {
  return (
    <section id="cardapio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Nosso Cardápio
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Pizzas feitas com <span className="text-primary">amor</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Todas as nossas pizzas são preparadas na hora com ingredientes frescos e assadas em forno a lenha.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {menuData.map((category, categoryIndex) => (
            <motion.div 
              key={category.title}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              <h3 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-warm rounded-full" />
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.pizzas.map((pizza, index) => (
                  <motion.div
                    key={pizza.name}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, y: -4 }}
                    className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 group"
                  >
                    <div className="flex flex-col sm:flex-row">
                      {/* Pizza Image */}
                      <div className="relative sm:w-32 sm:h-32 h-40 overflow-hidden flex-shrink-0">
                        <motion.img
                          src={pizza.image}
                          alt={pizza.name}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.4 }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/20 sm:block hidden" />
                      </div>
                      
                      {/* Pizza Info */}
                      <div className="flex-1 p-4 sm:p-5">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                              <h4 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                                {pizza.name}
                              </h4>
                              <div className="flex-1 border-b border-dashed border-border hidden sm:block" />
                              <span className="font-bold text-primary text-lg">
                                {pizza.price}
                              </span>
                            </div>
                            {pizza.description && (
                              <p className="text-sm text-muted-foreground">
                                {pizza.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex justify-between items-center mt-3">
                          <span className="text-primary text-lg font-bold sm:hidden">
                            {pizza.price}
                          </span>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all ml-auto" 
                            asChild
                          >
                            <a
                              href={`https://wa.me/5511999999999?text=Olá! Gostaria de pedir uma pizza ${pizza.name}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Pedir agora
                            </a>
                          </Button>
                        </div>
                      </div>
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
