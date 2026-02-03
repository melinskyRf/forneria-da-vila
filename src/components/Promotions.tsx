import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import promoDuasPizzas from "@/assets/promo-duas-pizzas.jpg";
import promoPizzaRefri from "@/assets/promo-pizza-refri.jpg";

const promos = [
  {
    title: "2 Médias por R$ 69,90",
    description: "Escolha 2 pizzas médias tradicionais",
    highlight: "Economia de R$ 20",
    image: promoDuasPizzas,
    oldPrice: "R$ 89,90",
    price: "R$ 69,90",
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
    <section id="promocoes" className="py-24 bg-foreground">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm text-background/60 uppercase tracking-widest mb-4">
            Promoções
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-background">
            Ofertas da Semana
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {promos.map((promo, index) => (
            <motion.div
              key={promo.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="group bg-background rounded-2xl overflow-hidden border border-border hover:shadow-2xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                    {promo.highlight}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                  {promo.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{promo.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    {promo.oldPrice && (
                      <span className="text-muted-foreground line-through text-sm">
                        {promo.oldPrice}
                      </span>
                    )}
                    <span className="text-xl font-bold text-primary">
                      {promo.price}
                    </span>
                  </div>
                  <Button size="sm" asChild>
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promotions;
