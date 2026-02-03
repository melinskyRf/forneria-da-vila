import { motion } from "framer-motion";
import { Clock, Flame, Star, Truck } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Delivery 45min",
    description: "Entrega rápida"
  },
  {
    icon: Flame,
    title: "Forno a Lenha",
    description: "Desde 2008"
  },
  {
    icon: Star,
    title: "4.8 Estrelas",
    description: "847 avaliações"
  },
  {
    icon: Truck,
    title: "Frete Grátis",
    description: "Acima de R$80"
  }
];

const Features = () => {
  return (
    <section className="py-8 bg-gradient-warm relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full pattern-lines" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="flex items-center gap-3 justify-center text-primary-foreground"
            >
              <div className="w-10 h-10 rounded-full bg-background/20 flex items-center justify-center">
                <feature.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">{feature.title}</p>
                <p className="text-xs text-primary-foreground/70">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
