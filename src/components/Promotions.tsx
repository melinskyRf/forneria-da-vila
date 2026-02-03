import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Tag, Clock, Percent } from "lucide-react";
import promoDuasPizzas from "@/assets/promo-duas-pizzas.jpg";
import promoPizzaRefri from "@/assets/promo-pizza-refri.jpg";

const promos = [
  {
    title: "Terça em Dobro",
    description: "Leve 2 pizzas tradicionais pelo preço de 1,5. Válido para retirada no balcão.",
    image: promoDuasPizzas,
    terms: "Terças-feiras, das 18h às 22h",
    discount: "50% OFF",
    icon: Percent,
  },
  {
    title: "Combo Almoço",
    description: "Pizza individual + refrigerante 350ml + sobremesa do dia.",
    image: promoPizzaRefri,
    price: "R$ 39,90",
    terms: "Seg a Sex, das 12h às 15h",
    discount: "25% OFF",
    icon: Tag,
  },
];

const Promotions = () => {
  return (
    <section id="promocoes" className="py-24 bg-foreground relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-24 h-24 border border-primary/20 rounded-full" />
      <div className="absolute bottom-10 right-10 w-32 h-32 border border-primary/20 rounded-full" />
      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-primary/50 rounded-full" />
      <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-primary/30 rounded-full" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Ofertas especiais</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-background mt-2 mb-4">
            Promoções da Semana
          </h2>
          <p className="text-background/70 text-lg">
            Aproveite nossas ofertas exclusivas e economize no seu pedido.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {promos.map((promo, index) => (
            <motion.div
              key={promo.title}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-elevated hover:shadow-glow transition-all duration-300"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                
                {/* Discount badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-primary text-primary-foreground text-sm font-bold px-4 py-2 rounded-full shadow-warm flex items-center gap-2">
                    <promo.icon className="w-4 h-4" />
                    {promo.discount}
                  </span>
                </div>

                {/* Title overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display text-2xl font-bold text-background">
                    {promo.title}
                  </h3>
                </div>
              </div>
              
              <div className="p-6 bg-gradient-to-b from-card to-secondary/30">
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {promo.description}
                </p>
                
                {promo.price && (
                  <p className="text-3xl font-display font-bold text-primary mb-4">
                    {promo.price}
                  </p>
                )}
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{promo.terms}</span>
                </div>
                
                <Button className="w-full" size="lg" asChild>
                  <a
                    href={`https://wa.me/5511999999999?text=Olá, quero aproveitar a promoção: ${promo.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Aproveitar oferta
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promotions;
