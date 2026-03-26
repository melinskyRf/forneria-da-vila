import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import promoDuasPizzas from "@/assets/promo-duas-pizzas.jpg";
import promoPizzaRefri from "@/assets/promo-pizza-refri.jpg";

const promos = [
  {
    title: "Terça em Dobro",
    description: "2 pizzas tradicionais pelo preço de 1,5. Retirada no balcão.",
    image: promoDuasPizzas,
    terms: "Terças, 18h às 22h",
    tag: "50% OFF na 2ª",
  },
  {
    title: "Combo Almoço",
    description: "Pizza individual + refri 350ml + sobremesa do dia por R$ 39,90.",
    image: promoPizzaRefri,
    terms: "Seg a Sex, 12h às 15h",
    tag: "R$ 39,90",
  },
];

const Promotions = () => {
  return (
    <section id="promocoes" className="py-20 bg-foreground">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-background mb-2">
            Promoções da Semana
          </h2>
          <p className="text-background/60">
            Ofertas com validade limitada.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {promos.map((promo, index) => (
            <motion.div
              key={promo.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-card rounded-xl overflow-hidden shadow-card"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3">
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full">
                    {promo.tag}
                  </span>
                </div>
              </div>
              
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  {promo.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {promo.description}
                </p>
                
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{promo.terms}</span>
                </div>
                
                <Button className="w-full" size="sm" asChild>
                  <a
                    href={`https://wa.me/5511999999999?text=Quero a promoção: ${promo.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Aproveitar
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
